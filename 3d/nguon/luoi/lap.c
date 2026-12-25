#include <stdint.h>
#include <math.h>
#include <stdlib.h>
// tích lũy số vòng quấn theo trục z của các tam giác vào lưới voxel
void dien(const double*v,const int64_t*f,int64_t nf,double x0,double y0,double z0,double h,int nx,int ny,int nz,int16_t*d){
  for(int64_t t=0;t<nf;t++){const double*a=v+3*f[3*t],*b=v+3*f[3*t+1],*c=v+3*f[3*t+2];
    double ax=(a[0]-x0)/h,ay=(a[1]-y0)/h,az=(a[2]-z0)/h,bx=(b[0]-x0)/h,by=(b[1]-y0)/h,bz=(b[2]-z0)/h,cx=(c[0]-x0)/h,cy=(c[1]-y0)/h,cz=(c[2]-z0)/h;
    double D=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(fabs(D)<1e-14)continue;int s=D>0?1:-1;
    int i0=ceil(fmin(ax,fmin(bx,cx))-1e-9),i1=floor(fmax(ax,fmax(bx,cx))+1e-9),j0=ceil(fmin(ay,fmin(by,cy))-1e-9),j1=floor(fmax(ay,fmax(by,cy))+1e-9);
    if(i0<0)i0=0;if(j0<0)j0=0;if(i1>=nx)i1=nx-1;if(j1>=ny)j1=ny-1;
    for(int j=j0;j<=j1;j++)for(int i=i0;i<=i1;i++){double px=i+1.7e-7,py=j+3.1e-7;
      double w0=((bx-px)*(cy-py)-(cx-px)*(by-py))/D,w1=((cx-px)*(ay-py)-(ax-px)*(cy-py))/D,w2=1-w0-w1;
      if(w0<0||w1<0||w2<0)continue;double z=w0*az+w1*bz+w2*cz;int k=ceil(z);if(k<0)k=0;if(k>=nz)continue;
      // mặt hướng +z (s>0) là ra khỏi khối
      d[((int64_t)j*nx+i)*nz+k]+=-s;}
  }}
void quet(int16_t*d,int64_t cot,int nz,uint8_t*o){for(int64_t c=0;c<cot;c++){int w=0;for(int k=0;k<nz;k++){w+=d[c*nz+k];o[c*nz+k]=w>0;}}}
// lấp kín từ mặt đầu tới mặt cuối của mỗi cột
void lapcot(uint8_t*o,int64_t cot,int nz){for(int64_t c=0;c<cot;c++){uint8_t*p=o+c*nz;int a=0,b=nz-1;while(a<nz&&!p[a])a++;while(b>=0&&!p[b])b--;for(int k=a;k<=b;k++)p[k]=1;}}
