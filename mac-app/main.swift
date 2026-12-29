// SchaakPret voor de Mac: de web-app in een eigen venster. Alle bestanden zitten in de app zelf,
// dus er is geen server nodig; internet alleen voor het ophalen van Lichess-partijen. Bouwen: mac-app/bouw.sh

import Cocoa
import WebKit

let startURL = URL(string: "schaakpret://app/index.html")!

// Levert de bestanden uit de app aan het venster.
final class Bestanden: NSObject, WKURLSchemeHandler {
    let basis = Bundle.main.resourceURL!.appendingPathComponent("web").standardizedFileURL
    let soorten = ["html": "text/html", "js": "text/javascript", "css": "text/css", "json": "application/json", "png": "image/png", "wasm": "application/wasm", "txt": "text/plain"]

    func webView(_ webView: WKWebView, start taak: WKURLSchemeTask) {
        let url = taak.request.url!
        let bestand = basis.appendingPathComponent(url.path == "/" ? "index.html" : url.path).standardizedFileURL
        guard bestand.path.hasPrefix(basis.path + "/"), let data = try? Data(contentsOf: bestand) else {
            taak.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let kop = ["Content-Type": (soorten[bestand.pathExtension] ?? "application/octet-stream") + "; charset=utf-8",
                   "Content-Length": String(data.count), "Cache-Control": "no-cache"]
        taak.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: kop)!)
        taak.didReceive(data)
        taak.didFinish()
    }
    func webView(_ webView: WKWebView, stop taak: WKURLSchemeTask) {}
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate {
    var window: NSWindow!
    var web: WKWebView!

    func applicationDidFinishLaunching(_ notification: Notification) {
        maakMenu()
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(Bestanden(), forURLScheme: "schaakpret")
        config.mediaTypesRequiringUserActionForPlayback = []
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self

        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1180, height: 840),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        window.title = "SchaakPret"
        window.minSize = NSSize(width: 480, height: 520)
        window.collectionBehavior = [.fullScreenPrimary]
        window.contentView = web
        window.center()
        window.setFrameAutosaveName("SchaakPret")
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
        web.load(URLRequest(url: startURL))
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    // Links naar buiten (Lichess, licenties) openen in de gewone browser
    func webView(_ webView: WKWebView, decidePolicyFor actie: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = actie.request.url, url.scheme != "schaakpret" else { return decisionHandler(.allow) }
        if url.scheme == "https", actie.navigationType == .linkActivated { NSWorkspace.shared.open(url) }
        decisionHandler(.cancel)
    }
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for actie: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = actie.request.url, url.scheme == "https" { NSWorkspace.shared.open(url) }
        return nil
    }

    // Bevestigingsvraag
    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage bericht: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = NSAlert(); a.messageText = bericht; a.addButton(withTitle: "Doorgaan"); a.addButton(withTitle: "Annuleer")
        a.beginSheetModal(for: window) { completionHandler($0 == .alertFirstButtonReturn) }
    }

    #if PROEF
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let env = ProcessInfo.processInfo.environment
        let js = try! String(contentsOfFile: env["PROEF_JS"]!, encoding: .utf8)
        webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { r in
            print(r)
            webView.takeSnapshot(with: nil) { beeld, _ in
                if let t = beeld?.tiffRepresentation, let b = NSBitmapImageRep(data: t)?.representation(using: .png, properties: [:]) {
                    try? b.write(to: URL(fileURLWithPath: env["PROEF_UIT"]! + "/venster.png"))
                }
                DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { NSApp.terminate(nil) }
            }
        }
    }
    #endif

    func maakMenu() {
        let balk = NSMenu()
        func menu(_ titel: String, _ items: [NSMenuItem]) {
            let m = NSMenu(title: titel); items.forEach(m.addItem)
            let i = NSMenuItem(); i.submenu = m; balk.addItem(i)
        }
        let vol = NSMenuItem(title: "Volledig scherm", action: #selector(NSWindow.toggleFullScreen(_:)), keyEquivalent: "f")
        vol.keyEquivalentModifierMask = [.command, .control]
        menu("SchaakPret", [
            NSMenuItem(title: "Over SchaakPret", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: ""),
            .separator(),
            NSMenuItem(title: "Verberg SchaakPret", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h"),
            NSMenuItem(title: "Stop SchaakPret", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")])
        menu("Wijzig", [   // nodig voor knippen en plakken in het naamveld
            NSMenuItem(title: "Herstel", action: Selector(("undo:")), keyEquivalent: "z"),
            .separator(),
            NSMenuItem(title: "Knip", action: #selector(NSText.cut(_:)), keyEquivalent: "x"),
            NSMenuItem(title: "Kopieer", action: #selector(NSText.copy(_:)), keyEquivalent: "c"),
            NSMenuItem(title: "Plak", action: #selector(NSText.paste(_:)), keyEquivalent: "v"),
            NSMenuItem(title: "Selecteer alles", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")])
        menu("Venster", [vol,
            NSMenuItem(title: "Minimaliseer", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m"),
            NSMenuItem(title: "Sluit", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")])
        NSApp.mainMenu = balk
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
