import cv2,numpy as np,glob,os,shutil
from PIL import Image
os.makedirs('img',exist_ok=True); [os.remove(f) for f in glob.glob('img/*') if 'logo' not in f]
def wh(s,o,w,q=78): im=Image.open(s).convert('RGB'); im.thumbnail((w,w),Image.LANCZOS); im.save('img/'+o,quality=q,method=6)
def rgba(im,o,w,q=82):
    b=im.getchannel('A').point(lambda v:255 if v>14 else 0).getbbox(); im=im.crop(b); im.thumbnail((w,w),Image.LANCZOS); im.save('img/'+o,quality=q,method=6)
wh('in/home_hero.png','home.webp',1344,80); wh('in/end_free.png','free.webp',1344,80)
for i in range(1,7): wh(f'in/scene_{i}.png',f's{i}.webp',1200)
for b in('cave','fire','forest','peak','stage','swamp'): wh(f'in/bg_{b}.png',f'b_{b}.webp',1200,68)
for f in glob.glob('in/c_*.png')+glob.glob('in/p_*.png'):
    n=os.path.basename(f)[:-4]
    rgba(Image.open(f).convert('RGBA'),n+'.webp',340)
def soft(c,enc=False):
    "white background to transparency, only where it touches the edge"
    a=c.astype(np.float32); bg=np.median(np.concatenate([a[:3].reshape(-1,3),a[-3:].reshape(-1,3)]),0); a=np.clip(a/bg*255,0,255); mn=a.min(2); m=(mn>168).astype(np.uint8); k,lab=cv2.connectedComponents(m)
    e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); e.discard(0); out=np.isin(lab,list(e));
    if enc:   # white left between legs, tails and wings
        k2,l2,s2,_=cv2.connectedComponentsWithStats((mn>243).astype(np.uint8)); out|=np.isin(l2,[i for i in range(1,k2) if s2[i][4]>70])
    al=np.ones(mn.shape,np.float32); al[out]=np.clip((255-mn[out]-5)/82,0,1); A=al[...,None]; col=np.where(A>.02,(a-255*(1-A))/np.maximum(A,.02),0)
    return Image.fromarray(np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8),'RGBA')
def cells(f,n,d=9):
    g=np.array(Image.open(f).convert('RGB')); bg=np.median(g[:6].reshape(-1,3),0); m=(np.abs(g.astype(int)-bg).max(2)>16).astype(np.uint8); m=cv2.dilate(m,np.ones((d,d))); k,lab,st,_=cv2.connectedComponentsWithStats(m)
    b=sorted([st[i][:5] for i in range(1,k)],key=lambda s:-s[2]*s[3])[:n]; b=[[int(v) for v in s] for s in b]; b.sort(key=lambda s:s[1]+s[3]/2); R=[];
    for s in b:
        cy=s[1]+s[3]/2
        if R and abs(cy-R[-1][0])<s[3]*.45: R[-1][1].append(s)
        else: R.append([cy,[s]])
    return g,[s for r in R for s in sorted(r[1],key=lambda s:s[0])]
def sheet(name,n,out,w,inset=0,mode='soft',d=9):
    g,B=cells(f'in/{name}.png',n,d); assert len(B)==n
    for o,(x,y,W,H,_) in zip(out,B):
        if o is None: continue
        p=d//2+inset; c=g[max(0,y+p):y+H-p,max(0,x+p):x+W-p]
        im=soft(np.pad(c,((4,4),(4,4),(0,0)),constant_values=255) if inset==0 else c,name in('sheet_dragon_faces','sheet_awards')) if mode=='soft' else Image.fromarray(c).convert('RGBA'); rgba(im,o+'.webp',w)
    print(name,[(b[2],b[3]) for b in B])
sheet('sheet_stops',7,[f'k{i}' for i in range(7)],150); sheet('sheet_chain',3,['l0','l1','l2'],420,3,'sq'); sheet('sheet_stamps',4,['st_real','st_fake','st_star','st_flame'],260,9)
sheet('sheet_storm',5,[f'w{i}' for i in range(5)],170,d=15); sheet('sheet_tricks',8,[f't{i}' for i in range(8)],170,d=25); sheet('sheet_beats',5,[f'n{i}' for i in range(5)],150,3,'sq')
ENC=0
sheet('sheet_buttons',16,['u_play','u_pause','u_again','u_mic','u_stop','u_say','u_set','u_solo','u_pairs','u_groups','u_teacher','u_cup','u_save','u_del','u_text','u_x'],130)
sheet('sheet_awards',4,[f'm{i}' for i in range(4)],240,7); sheet('sheet_dragon_faces',6,['d_yes','d_listen','d_think','d_close','d_clap','d_sleep'],330,d=21)
g=np.array(Image.open('in/sheet_bow_faces.png').convert('RGB')); q=(g.min(2)<200); cols=q.sum(0); xs=np.where(cols>0)[0]; x0,x1=xs[0],xs[-1]; cut=[x0]+[int(x0+(x1-x0)*i/4)-40+int(cols[int(x0+(x1-x0)*i/4)-40:int(x0+(x1-x0)*i/4)+40].argmin()) for i in(1,2,3)]+[x1]
for i,o in enumerate(['b_laugh','b_angry','b_shock','b_shy']): rgba(soft(np.pad(g[:,cut[i]:cut[i+1]],((4,4),(4,4),(0,0)),constant_values=255)),o+'.webp',300)
shutil.copy('/home/claude/wh-talk/tools/myalm-logo.png','img/logo.png')
fs=[f for f in sorted(glob.glob('img/*.webp'))]; sm=[f for f in fs if os.path.basename(f)[0] in 'kltnumdw' or os.path.basename(f)[:3]=='st_' or os.path.basename(f)[:2] in('b_',) and os.path.getsize(f)<40000]
S=Image.new('RGB',(12*110,((len(sm)+11)//12)*110),(24,42,58))
for i,f in enumerate(sm): im=Image.open(f).convert('RGBA'); im.thumbnail((104,104)); S.paste(im,((i%12)*110+3,(i//12)*110+3),im)
S.save('g3.jpg',quality=85); print(len(fs),sum(os.path.getsize(f) for f in fs)//1000,'KB')
