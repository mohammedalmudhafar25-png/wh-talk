import cv2,numpy as np
from PIL import Image
rng=np.random.default_rng(19)
def fbm(h,w,base=4,oc=6,p=.55):
    o=np.zeros((h,w),np.float32);a=1;t=0
    for i in range(oc):
        n=base*2**i; g=rng.random((max(2,int(n*h/w)+2),n+2)).astype(np.float32); o+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); t+=a; a*=p
    o/=t; return (o-o.min())/(o.max()-o.min())
def parch(w,h,edge,name,rough=1.,dark=1.,q=84):
    f=fbm(h,w,5); g=fbm(h,w,40,3); y,x=np.mgrid[0:h,0:w].astype(np.float32); d=np.minimum.reduce([x,y,w-1-x,h-1-y])
    tear=(fbm(h,w,14,5,.6)-.5)*edge*1.1*rough+(fbm(h,w,60,3)-.5)*edge*.45*rough; e=d-edge*.42+tear     # distance to the torn edge
    a=np.clip(e/1.6,0,1); base=np.array([236,220,180],np.float32); low=np.array([205,176,122],np.float32); m=np.clip(.75*f+.3*g,0,1)[...,None]; c=base*(1-m*.55)+low*m*.55
    fib=cv2.GaussianBlur(rng.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=5,sigmaY=.6); c+=(fib/fib.std()*2.2)[...,None]
    st=fbm(h,w,7,4); c-= (np.clip(st-.62,0,1)*90)[...,None]*np.array([.6,.8,1.1])
    b=np.exp(-np.clip(e,0,None)/(edge*.55))[...,None]*dark; c=c*(1-b*.62)+np.array([112,60,22])*b*.62; k=np.exp(-np.clip(e,0,None)/(edge*.1))[...,None]; c=c*(1-k*.9)+np.array([24,12,6])*k*.9
    Image.fromarray(np.dstack([np.clip(c,0,255),a*255]).astype(np.uint8),'RGBA').save(f'img/{name}.webp',quality=q,method=6)
parch(1300,860,46,'x_page'); parch(700,150,22,'x_slip',.8,.8); parch(1600,120,30,'x_head',.8,.5)
# stone: rim from the painted buttons, face from noise of the same colour
g=np.array(Image.open('in/sheet_buttons.png').convert('RGB')).astype(np.float32); T=[]
src=open('imgs.py').read(); ns={}
exec(src[src.index('def cells'):src.index('def sheet')],dict(np=np,Image=Image,cv2=cv2),ns); _,B=ns['cells']('in/sheet_buttons.png',16,9)
for x,y,W,H,_ in B: T.append(cv2.resize(g[y+8:y+H-8,x+8:x+W-8],(176,176)))
med=np.median(np.stack(T),0); alp=np.clip((250-np.median(np.stack([t.min(2) for t in T]),0))/60,0,1); R=30; face=np.median(med[R:R+10,40:136].reshape(-1,3),0); print('stone',face)
def stone(w,h,name,glow=None,crack=0):
    o=np.zeros((h,w,3),np.float32); al=np.ones((h,w),np.float32); n=fbm(h,w,6,6,.62); v=fbm(h,w,26,4); o[:]=face*1.02; o+=((n-.5)*46+(v-.5)*26)[...,None]*np.array([.9,1.05,1.0]); o+=(np.clip(fbm(h,w,8,4)-.58,0,1)*70)[...,None]*np.array([.6,.9,.35])   # moss
    ridge=np.abs(fbm(h,w,9,5)-.5); o*=(1-.45*np.exp(-ridge*90))[...,None]
    s=R; M=np.zeros((h,w),np.float32)
    def put(dst,srcp,am): 
        y0,y1,x0,x1=dst; q=cv2.resize(srcp,(x1-x0,y1-y0)); qa=cv2.resize(am,(x1-x0,y1-y0)); return q,qa
    r3=np.concatenate([med,alp[...,None]],2); yy,xx=np.mgrid[0:176,0:176]; rim=np.minimum.reduce([xx,yy,175-xx,175-yy]).astype(np.float32); wt=np.clip((s-rim)/9,0,1); r4=np.concatenate([r3,wt[...,None]],2)
    for (dy,sy) in (((0,s),(0,s)),((s,h-s),(s,176-s)),((h-s,h),(176-s,176))):
        for (dx,sx) in (((0,s),(0,s)),((s,w-s),(s,176-s)),((w-s,w),(176-s,176))):
            if dy==(s,h-s) and dx==(s,w-s): continue
            q=cv2.resize(r4[sy[0]:sy[1],sx[0]:sx[1]],(dx[1]-dx[0],dy[1]-dy[0]),interpolation=cv2.INTER_LINEAR); k=q[...,4:5]; o[dy[0]:dy[1],dx[0]:dx[1]]=o[dy[0]:dy[1],dx[0]:dx[1]]*(1-k)+q[...,:3]*k; al[dy[0]:dy[1],dx[0]:dx[1]]=q[...,3]
    if glow is not None:
        y,x=np.mgrid[0:h,0:w].astype(np.float32); dd=np.minimum.reduce([x,y,w-1-x,h-1-y]); z=np.exp(-((dd-11)/7)**2)*.95+np.exp(-np.clip(dd-11,0,None)/26)*.35; z=(z*(.75+.5*n))[...,None]; o=o*(1-.35*np.clip(z,0,1))+np.array(glow,np.float32)*z*.8; o+=(np.exp(-ridge*70)*(crack))[...,None]*np.array(glow)
    o=o*(.74 if glow is None else .86)
    Image.fromarray(np.dstack([np.clip(o,0,255),al*255]).astype(np.uint8),'RGBA').save(f'img/{name}.webp',quality=86,method=6)
stone(420,150,'x_stone'); stone(420,150,'x_ember',(255,120,30)); stone(420,150,'x_dim',(120,110,220)); stone(520,300,'x_tab'); stone(520,300,'x_tabhit',(255,140,40),.9); stone(520,300,'x_tabbad',(190,30,20),.5)
# torn mask for paintings
h,w=540,960; y,x=np.mgrid[0:h,0:w].astype(np.float32); d=np.minimum.reduce([x,y,w-1-x,h-1-y]); e=d-9+(fbm(h,w,18,5,.6)-.5)*34; Image.fromarray(np.dstack([np.zeros((h,w,3)),np.clip(e/5,0,1)*255]).astype(np.uint8),'RGBA').save('img/x_mask.webp',quality=80)
S=Image.new('RGB',(1320,1300),(30,52,60)); yy=0
for n,pos in(('x_page',(10,10)),('x_slip',(10,880)),('x_stone',(720,880)),('x_ember',(720,1040)),('x_tab',(10,1040)),('x_tabhit',(1150,880)),('x_head',(10,1200))): i=Image.open(f'img/{n}.webp').convert('RGBA'); S.paste(i,pos,i)
S.save('g4.jpg',quality=86)
