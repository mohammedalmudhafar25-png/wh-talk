import cv2,numpy as np,os,shutil
I='/home/claude/l11s/in/';O='img/';shutil.rmtree('img',ignore_errors=True);os.makedirs('img')
def load(n):
    a=cv2.imread(I+n+'.jpg').astype(np.float32)
    k=np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3)]);bg=np.median(k,0)
    a=np.clip(a*(255/(bg-7)),0,255);return a.astype(np.uint8)
def sv(a,n,w=None,q=80):
    if w and a.shape[1]>w:a=cv2.resize(a,(w,int(a.shape[0]*w/a.shape[1])),interpolation=cv2.INTER_AREA)
    cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
def trim(a,p=6,th=238):
    m=a.min(2)<th;m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2)));y,x=np.where(m);h,w=m.shape
    return a[max(0,y.min()-p):min(h,y.max()+p),max(0,x.min()-p):min(w,x.max()+p)]
def grid(a,c,r,y0=0,y1=None,mx=0,inset=0):
    h,w=a.shape[:2];return[a[int(h*j/r)+inset:int(h*(j+1)/r)-inset,int(w*i/c)+inset:int(w*(i+1)/c)-inset] for j in range(r) for i in range(c)]
def cutout(a,tol=14,er=1,keep=1):
    """paper outside the drawing becomes transparent, inside stays"""
    h,w=a.shape[:2];b=cv2.copyMakeBorder(a,2,2,2,2,cv2.BORDER_CONSTANT,value=(255,255,255));m=np.zeros((h+6,w+6),np.uint8)
    cv2.floodFill(b.copy(),m,(0,0),0,(tol,)*3,(tol,)*3,8|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
    o=(m[3:-3,3:-3]==0).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(o);big=st[1:,4].max();o=np.isin(l,[i for i in range(1,n) if st[i,4]>big*.004]).astype(np.uint8)
    al=cv2.GaussianBlur(cv2.erode(o*255,np.ones((3,3)),iterations=er),(3,3),.8);return np.dstack([a,al])
def trima(a,p=3):
    y,x=np.where(a[...,3]>20);return a[max(0,y.min()-p):y.max()+p,max(0,x.min()-p):x.max()+p]
# full pictures (multiplied onto the page)
for n,w in [('home_space',1344),('end_table',1200)]:sv(load(n),n,w,78)
for i,n in enumerate('night river whoosh tape stick spread wrap pull'.split()):
    a=load(f'story_{i+1}_{n}');sv(trim(a,10),f'story{i}',820,78)
a=load('cover_square');sv(a[90:930,60:970],'cover',500,80)
sv(load('class_kitchen')[8:748,158:1186],'class_kitchen',1028,78)
# zaid
for i,g in enumerate(grid(load('zaid_sheet'),3,2)):sv(trima(cutout(g)),f'z{i}',None,84)
# how
for s,n in enumerate(('how_1','how_2')):
    a=load(n);xs=[(55,338),(372,656),(690,972),(1007,1290)] if s==0 else [(52,335),(372,654),(690,972),(1009,1292)];ys=[(77,362),(396,681)] if s==0 else [(72,358),(400,685)]
    for r in range(2):
        for c in range(4):sv(a[ys[r][0]+5:ys[r][1]-5,xs[c][0]+5:xs[c][1]-5],f'how{s*2+r}_{c}',None,80)
for i,g in enumerate(grid(load('talk_sheet'),3,2)):sv(trim(g,8),f'talk{i}',None,80)
w1=load('words_1')
g=[w1[(50 if r==0 else 390):(370 if r==0 else 705),x0:x1] for r in range(2) for x0,x1 in((42,328),(344,664),(680,1000),(1016,1330))]
w2=load('words_2')
# the bottle in the picnic basket goes: paper white, and the basket edge stays
def nobottle(a):
    b=a.copy();z=b[430:690,60:360];f=3
    pts=np.array([[612,186],[664,186],[664,222],[636,284],[618,290],[594,283],[572,292],[552,300],[548,290],[575,240],[600,232]],np.int32)
    M=np.zeros((780,900),np.uint8);cv2.fillPoly(M,[pts],255);M=cv2.resize(M,(300,260),interpolation=cv2.INTER_AREA)
    k=(M>90);z[k]=(252,253,253)
    b[430:690,60:360]=z;return b
w2=nobottle(w2);cv2.imwrite('tmp/b2.png',cv2.resize(w2[430:690,60:360],(900,780)))
g+=grid(w2,4,2)
for i,x in enumerate(g):sv(trim(x,6),f'w{i}',300,80)
T_=load('tape_sheet')
for i,(x0,y0,x1,y1) in enumerate([(60,175,385,335),(430,175,625,335),(680,170,985,335),(1030,175,1280,335),(80,435,365,590),(428,435,620,590),(670,425,992,590),(1035,430,1280,590)]):sv(trima(cutout(T_[y0:y1,x0:x1],10)),f'tp{i}',None,84)
for i,x in enumerate(grid(load('float_sheet'),4,2)):sv(trima(cutout(x)),f'fl{i}',230,82)
for i,x in enumerate(grid(load('stops_sheet'),4,2)):sv(trim(x,6),f's{i}',230,82)
for i,x in enumerate(grid(load('rewards_sheet'),4,1)):sv(trim(x,8),f'st{i}',300,80)
c=cv2.imread(I+'ui_card.jpg');sv(c[208:955,168:697],'card',None,88)
sv(load('ui_page')[60:800,110:1045],'page',800,80)
# window: transparent outside and inside, stretched in the middle so the hole is 16:9
a=load('ui_window')[98:672,285:1100];co=cutout(a,12)
h,w=a.shape[:2];m=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(a.copy(),m,(w//2,h//2),0,(12,)*3,(12,)*3,8|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
hole=m[1:-1,1:-1]>0;hole=cv2.morphologyEx(hole.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9)))>0
ys,xs=np.where(hole);print('hole',xs.min(),xs.max(),ys.min(),ys.max(),a.shape)
inn=cv2.erode(hole.astype(np.uint8),np.ones((3,3)),iterations=1);co[...,3]=np.where(inn>0,0,co[...,3])
hw,hh=xs.max()-xs.min()+1,ys.max()-ys.min()+1;need=int(hh*854/480)-hw;x0,x1=200,560  # straight part between the screws
mid=cv2.resize(co[:,x0:x1],(x1-x0+need,h),interpolation=cv2.INTER_LINEAR);co=np.hstack([co[:,:x0],mid,co[:,x1:]])
W=co.shape[1];print('frame %',W,h,'left',100*xs.min()/W,'width',100*(hw+need)/W,'top',100*ys.min()/h,'height',100*hh/h,'ratio',W/h)
sv(co,'window',None,86)
shutil.copy('tmp/poster.jpg','img/poster.jpg')
R='/home/claude/wh-talk/review-a1-a2-mixed-up-copybook/assets/'
for f in ['m_check.webp','m_star.webp','myalm-logo.png']:shutil.copy(R+f,O+f)
