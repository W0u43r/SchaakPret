// Klein rekenprogramma voor Maia-3. gebruik: maia < invoer (per regel 768 bits als hex-loze 0/1-string, elo, elo) > logits (binair 4352+3 floats per regel)
#include <Accelerate/Accelerate.h>
#include <cstdio>
#include <cmath>
#include <fstream>
#include <iostream>
#include <sstream>
#include <memory>
#include <string>
#include <vector>
#include <cstdlib>
using namespace std; typedef vector<long> D; struct T{D d;vector<float> f;}; typedef shared_ptr<T> P;
struct N{string op;vector<int> i;int o,ax,keep;float v;vector<int> p;};
static long tel(const D&d){long n=1;for(long x:d)n*=x;return n;}
static P mk(D d){auto t=make_shared<T>();t->d=d;t->f.resize(tel(d));return t;}
#define EIS(c) do{if(!(c)){fprintf(stderr,"fout regel %d: %s\n",__LINE__,#c);exit(1);}}while(0)
template<class F>P twee(P a,P b,F f){size_t n=max(a->d.size(),b->d.size());D d(n),sa(n),sb(n);long ta=1,tb=1;
 for(long k=n-1;k>=0;k--){long ia=k-(long)(n-a->d.size()),ib=k-(long)(n-b->d.size());long x=ia>=0?a->d[ia]:1,y=ib>=0?b->d[ib]:1;EIS(x==y||x==1||y==1);d[k]=x==1?y:x;sa[k]=x==1?0:ta;sb[k]=y==1?0:tb;ta*=x;tb*=y;}
 P r=mk(d);long m=r->f.size();if(a->f.size()==m&&b->f.size()==m){for(long k=0;k<m;k++)r->f[k]=f(a->f[k],b->f[k]);return r;}if(b->f.size()==1&&a->f.size()==m){for(long k=0;k<m;k++)r->f[k]=f(a->f[k],b->f[0]);return r;}
 D c(n);long x=0,y=0;for(long k=0;k<m;k++){r->f[k]=f(a->f[x],b->f[y]);for(long q=n-1;q>=0;q--){c[q]++;x+=sa[q];y+=sb[q];if(c[q]<d[q])break;x-=sa[q]*d[q];y-=sb[q]*d[q];c[q]=0;}}return r;}
template<class F>P een(P a,F f){P r=mk(a->d);for(size_t k=0;k<a->f.size();k++)r->f[k]=f(a->f[k]);return r;}
static void mm(bool tb,long m,long n,long k,const float*a,const float*b,float*c){cblas_sgemm(CblasRowMajor,CblasNoTrans,tb?CblasTrans:CblasNoTrans,m,n,k,1,a,k,b,tb?k:n,0,c,n);}
int main(int ac,char**av){ifstream g("graaf.txt");FILE*wb=fopen("gewicht.bin","rb");vector<P>V(20000);vector<N>ns;int in[3],uit[2];string l;
 while(getline(g,l)){stringstream s(l);char k;s>>k;if(k=='W'){int id,n;s>>id>>n;D d(n);for(auto&x:d)s>>x;V[id]=mk(d);EIS(fread(V[id]->f.data(),4,V[id]->f.size(),wb)==V[id]->f.size());}
  else if(k=='N'){N n;int c;s>>n.op>>c;n.i.resize(c);for(auto&x:n.i)s>>x;string v;s>>n.o>>n.ax>>n.keep>>v;n.v=stof(v);s>>c;n.p.resize(c);for(auto&x:n.p)s>>x;ns.push_back(n);}
  else s>>in[0]>>in[1]>>in[2]>>uit[0]>>uit[1];}
 vector<string> rij;vector<float>e1,e2;string t;float a1,a2;while(cin>>t>>a1>>a2){rij.push_back(t);e1.push_back(a1);e2.push_back(a2);}
 const long BB=16;for(size_t s0=0;s0<rij.size();s0+=BB){long B=min((size_t)BB,rij.size()-s0);auto X=V;P tk=mk({B,64,12}),p1=mk({B}),p2=mk({B});for(long b=0;b<B;b++){EIS(rij[s0+b].size()==768);for(int k=0;k<768;k++)tk->f[b*768+k]=rij[s0+b][k]-'0';p1->f[b]=e1[s0+b];p2->f[b]=e2[s0+b];}
  X[in[0]]=tk;X[in[1]]=p1;X[in[2]]=p2;
  for(auto&n:ns){vector<P>i;for(int k:n.i){EIS(X[k]);i.push_back(X[k]);}P a=i[0],r;const string&o=n.op;long nd=a->d.size();auto as=[&](long x,long m){return x<0?x+m:x;};
   if(o=="Cast")r=a;else if(o=="Add")r=twee(a,i[1],[](float x,float y){return x+y;});else if(o=="Mul")r=twee(a,i[1],[](float x,float y){return x*y;});else if(o=="Sub")r=twee(a,i[1],[](float x,float y){return x-y;});else if(o=="Div")r=twee(a,i[1],[](float x,float y){return x/y;});
   else if(o=="Sqrt")r=een(a,[](float x){return sqrtf(x);});else if(o=="Erf")r=een(a,[](float x){return erff(x);});else if(o=="Relu")r=een(a,[](float x){return x>0?x:0;});else if(o=="Clip"){float lo=i[1]->f[0],hi=i[2]->f[0];r=een(a,[=](float x){return min(hi,max(lo,x));});}
   else if(o=="Shape"){r=mk({nd});for(long k=0;k<nd;k++)r->f[k]=a->d[k];}
   else if(o=="ConstantOfShape"){D d;for(float x:a->f)d.push_back(x);r=mk(d);for(auto&x:r->f)x=n.v;}
   else if(o=="Unsqueeze"){EIS(i[1]->f.size()==1);r=make_shared<T>(*a);r->d.insert(r->d.begin()+as(i[1]->f[0],nd+1),1);}
   else if(o=="Squeeze"){EIS(i[1]->f.size()==1);long x=as(i[1]->f[0],nd);EIS(a->d[x]==1);r=make_shared<T>(*a);r->d.erase(r->d.begin()+x);}
   else if(o=="Reshape"){D d;long m=1,w=-1;for(size_t k=0;k<i[1]->f.size();k++){long x=i[1]->f[k];if(x==0)x=a->d[k];if(x<0)w=k;else m*=x;d.push_back(x);}if(w>=0)d[w]=a->f.size()/m;EIS(tel(d)==(long)a->f.size());r=make_shared<T>(*a);r->d=d;}
   else if(o=="Gather"){long x=as(n.ax,nd),bu=1,bi=1,m=a->d[x];for(long k=0;k<x;k++)bu*=a->d[k];for(long k=x+1;k<nd;k++)bi*=a->d[k];D d(a->d.begin(),a->d.begin()+x);d.insert(d.end(),i[1]->d.begin(),i[1]->d.end());d.insert(d.end(),a->d.begin()+x+1,a->d.end());r=mk(d);long c=i[1]->f.size();for(long u=0;u<bu;u++)for(long k=0;k<c;k++){long q=as(i[1]->f[k],m);EIS(q>=0&&q<m);copy_n(&a->f[(u*m+q)*bi],bi,&r->f[(u*c+k)*bi]);}}
   else if(o=="Concat"){long x=as(n.ax,nd),bu=1,som=0;for(long k=0;k<x;k++)bu*=a->d[k];for(auto&q:i){EIS((long)q->d.size()==nd);for(long k=0;k<nd;k++)EIS(k==x||q->d[k]==a->d[k]);som+=q->d[x];}D d=a->d;d[x]=som;r=mk(d);float*w=r->f.data();for(long u=0;u<bu;u++)for(auto&q:i){long c=q->f.size()/bu;copy_n(&q->f[u*c],c,w);w+=c;}}
   else if(o=="Slice"){EIS(i[1]->f.size()==1);long x=i.size()>3?as(i[3]->f[0],nd):0;if(i.size()>4)EIS(i[4]->f[0]==1);long m=a->d[x],b=min(m,max(0L,as(i[1]->f[0],m))),e=min(m,max(0L,as(i[2]->f[0],m))),bu=1,bi=1;for(long k=0;k<x;k++)bu*=a->d[k];for(long k=x+1;k<nd;k++)bi*=a->d[k];D d=a->d;d[x]=max(0L,e-b);r=mk(d);for(long u=0;u<bu;u++)copy_n(a->f.data()+(u*m+b)*bi,d[x]*bi,r->f.data()+u*d[x]*bi);}
   else if(o=="Tile"){D d=a->d;for(long k=0;k<nd;k++)d[k]*=i[1]->f[k];r=mk(d);D c(nd);for(auto&w:r->f){long q=0;for(long k=0;k<nd;k++)q=q*a->d[k]+c[k]%a->d[k];w=a->f[q];for(long k=nd-1;k>=0;k--){if(++c[k]<d[k])break;c[k]=0;}}}
   else if(o=="Expand"){D d;for(float x:i[1]->f)d.push_back(x<0?1:x);r=twee(a,mk(d),[](float x,float){return x;});}
   else if(o=="Transpose"){D d(nd),st(nd),s2(nd);long q=1;for(long k=nd-1;k>=0;k--){st[k]=q;q*=a->d[k];}for(long k=0;k<nd;k++){d[k]=a->d[n.p[k]];s2[k]=st[n.p[k]];}r=mk(d);D c(nd);long x=0;for(auto&w:r->f){w=a->f[x];for(long k=nd-1;k>=0;k--){c[k]++;x+=s2[k];if(c[k]<d[k])break;x-=s2[k]*d[k];c[k]=0;}}}
   else if(o=="MatMul"){P b=i[1];long k=a->d[nd-1],m=a->d[nd-2],nb=b->d.size(),c=b->d[nb-1];EIS(b->d[nb-2]==k);D d=a->d;d[nd-1]=c;r=mk(d);if(nb==2)mm(false,a->f.size()/k,c,k,a->f.data(),b->f.data(),r->f.data());else{EIS(nb==nd);for(long z=0;z<nd-2;z++)EIS(a->d[z]==b->d[z]);long bt=a->f.size()/(k*m);for(long z=0;z<bt;z++)mm(false,m,c,k,&a->f[z*m*k],&b->f[z*k*c],&r->f[z*m*c]);}}
   else if(o=="Gemm"||o=="EinOI"){P b=i[1];long k=a->d[nd-1],c=b->d[0];EIS(b->d[1]==k);D d=a->d;d[nd-1]=c;r=mk(d);mm(true,a->f.size()/k,c,k,a->f.data(),b->f.data(),r->f.data());if(o=="Gemm")for(size_t z=0;z<r->f.size();z++)r->f[z]+=i[2]->f[z%c];}
   else if(o=="EinBB"){P b=i[1];long I=a->d[1],k=a->d[2],J=b->d[1];r=mk({a->d[0],I,J});for(long z=0;z<a->d[0];z++)mm(true,I,J,k,&a->f[z*I*k],&b->f[z*J*k],&r->f[z*I*J]);}
   else if(o=="LayerNormalization"){long m=a->d[nd-1];EIS((long)i[1]->f.size()==m);r=mk(a->d);for(size_t z=0;z<a->f.size();z+=m){double s=0,q=0;for(long k=0;k<m;k++)s+=a->f[z+k];s/=m;for(long k=0;k<m;k++)q+=(a->f[z+k]-s)*(a->f[z+k]-s);q=1/sqrt(q/m+n.v);for(long k=0;k<m;k++)r->f[z+k]=(a->f[z+k]-s)*q*i[1]->f[k]+i[2]->f[k];}}
   else if(o=="Softmax"){long m=a->d[nd-1];r=mk(a->d);for(size_t z=0;z<a->f.size();z+=m){float h=-1e30;for(long k=0;k<m;k++)h=max(h,a->f[z+k]);double s=0;for(long k=0;k<m;k++)s+=r->f[z+k]=expf(a->f[z+k]-h);for(long k=0;k<m;k++)r->f[z+k]/=s;}}
   else if(o=="ReduceMean"){long x=as(n.p[0],nd),bu=1,bi=1,m=a->d[x];for(long k=0;k<x;k++)bu*=a->d[k];for(long k=x+1;k<nd;k++)bi*=a->d[k];D d=a->d;if(n.keep)d[x]=1;else d.erase(d.begin()+x);r=mk(d);for(long u=0;u<bu;u++)for(long k=0;k<m;k++)for(long q=0;q<bi;q++)r->f[u*bi+q]+=a->f[(u*m+k)*bi+q]/m;}
   else{fprintf(stderr,"onbekend %s\n",o.c_str());return 1;}
   X[n.o]=r;}
  P m=X[uit[0]],v=X[uit[1]];EIS(m->d==D({B,4352})&&v->d==D({B,3}));for(long b=0;b<B;b++){fwrite(&m->f[b*4352],4,4352,stdout);fwrite(&v->f[b*3],4,3,stdout);}}
}
