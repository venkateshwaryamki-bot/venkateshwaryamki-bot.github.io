import numpy as np, wave
SR=48000; N=SR*10; L=np.zeros(N); Rr=np.zeros(N)
t=np.arange(N)/SR; rng=np.random.default_rng(1)
def add(sig,start,pan=0.0,g=1.0):
    i=int(start*SR); s=sig[:max(0,N-i)]*g
    L[i:i+len(s)]+=s*(1-max(0,pan)); Rr[i:i+len(s)]+=s*(1+min(0,pan))
def env(n,a,r): e=np.ones(n); na=int(a*SR); e[:na]=np.linspace(0,1,na); e*=np.exp(-np.arange(n)/SR/r); return e
def lp(x,a):  # one-pole lowpass
    y=np.zeros_like(x); acc=0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
# 1) sub-bass rumble 0-4s (Salaar-style drone) + heartbeat-ish pulses
tt=np.arange(int(4.0*SR))/SR
drone=(np.sin(2*np.pi*38*tt)+.6*np.sin(2*np.pi*57*tt+np.sin(2*np.pi*.5*tt)))*np.minimum(tt/0.4,1)*np.minimum((4.0-tt)/0.15,1)
drone*=0.8+0.2*np.sin(2*np.pi*0.9*tt)
add(drone,0,g=.35)
hit=np.sin(2*np.pi*48*np.arange(int(1.2*SR))/SR*(1-np.arange(int(1.2*SR))/SR*.3))*env(int(1.2*SR),.005,.45)
add(hit,0.0,g=.7)
# low wind noise
wn=lp(rng.standard_normal(int(4*SR)),0.01)*np.minimum(tt/1,1)*np.minimum((4.0-tt)/0.1,1)
add(wn/np.abs(wn).max(),0,g=.12)
# 2) metallic clinks at 1.2, 2.8
def clink():
    n=int(1.0*SR); x=np.arange(n)/SR; s=np.zeros(n)
    for f,d in [(1830,.25),(2740,.18),(4120,.12),(5310,.09),(870,.35)]: s+=np.sin(2*np.pi*f*x)*np.exp(-x/d)
    s+=rng.standard_normal(n)*np.exp(-x/.01)*.8; return s/np.abs(s).max()
add(clink(),1.2,pan=.3,g=.45); add(clink(),2.8,pan=.3,g=.4)
# 3) whip-pan whoosh at 3.95-4.3
n=int(.45*SR); x=np.arange(n)/SR; w=rng.standard_normal(n)
w=w-lp(w,0.05); w*=np.sin(np.pi*x/x[-1])**2
add(w/np.abs(w).max(),3.92,g=.55)
# 4) clock ticks 4.3 - 6.8 (every 0.5s), tock alternating
k=0
for st in np.arange(4.3,6.8,0.25):
    n=int(.06*SR); x=np.arange(n)/SR; f=3200 if k%2==0 else 2500
    s=np.sin(2*np.pi*f*x)*np.exp(-x/.008)+rng.standard_normal(n)*np.exp(-x/.003)*.5
    add(s,st,pan=.2 if k%2 else -.2,g=.35); k+=1
# tension pad under 4.3-6.8
tt=np.arange(int(2.5*SR))/SR
pad=(np.sin(2*np.pi*55*tt)+.5*np.sin(2*np.pi*82.4*tt)+.25*np.sin(2*np.pi*116.5*tt))*np.minimum(tt/.3,1)*np.minimum((2.5-tt)/0.02,1)*(0.6+0.4*tt/2.5)
add(pad,4.3,g=.22)
# rule card slam at 4.5
n=int(.6*SR); x=np.arange(n)/SR
slam=np.sin(2*np.pi*(90-40*x)*x)*np.exp(-x/.18)+lp(rng.standard_normal(n),.2)*np.exp(-x/.05)*2
add(slam/np.abs(slam).max(),4.5,g=.6)
# 5) dead silence 6.8-7.0 handled by gate below
# 6) BOING at 7.0
n=int(.7*SR); x=np.arange(n)/SR
f=220+180*np.exp(-x/.08)*np.cos(2*np.pi*9*x); ph=2*np.pi*np.cumsum(f)/SR
boing=np.sin(ph)*np.exp(-x/.25)+.3*np.sin(2*ph)*np.exp(-x/.15)
add(boing,7.0,g=.55)
# torch click
n=int(.03*SR); add(rng.standard_normal(n)*np.exp(-np.arange(n)/SR/.004),6.98,g=.4)
# goat bleat "meh-eh-eh" ~7.25
n=int(.9*SR); x=np.arange(n)/SR
f0=480+40*np.sin(2*np.pi*3*x)+ 30*np.sign(np.sin(2*np.pi*11*x))
ph=2*np.pi*np.cumsum(f0)/SR; src=sum(np.sin(h*ph)/h for h in range(1,12))
amp=np.minimum(x/.04,1)*np.exp(-x/.6)*(0.7+0.3*np.sin(2*np.pi*11*x))
add(src*amp/np.abs(src*amp).max(),7.2,pan=-.25,g=.35)
# chewing crunches 7.3-8.2
for st in np.arange(7.3,8.2,0.14):
    n=int(.05*SR); s=rng.standard_normal(n)*np.exp(-np.arange(n)/SR/.012); add(s-lp(s,.3),st,pan=-.2,g=.18)
# comedy gasp at 8.2 (rising breathy noise)
n=int(.45*SR); x=np.arange(n)/SR; gs=rng.standard_normal(n); gs=gs-lp(gs,.08)
gs*=np.minimum(x/.05,1)*np.exp(-x/.25); add(gs/np.abs(gs).max(),8.2,g=.4)
# panic ostinato 8.2-9.8 : fast plucky comedy notes
notes=[659,784,659,880,659,784,988,880]*2
for i,st in enumerate(np.arange(8.25,9.8,0.1)):
    n=int(.12*SR); x=np.arange(n)/SR; f=notes[i%len(notes)]
    s=(np.sign(np.sin(2*np.pi*f*x))*.3+np.sin(2*np.pi*f*x))*np.exp(-x/.04)
    add(s,st,g=.12)
# freeze hit 9.8
n=int(.25*SR); x=np.arange(n)/SR
fz=np.sin(2*np.pi*60*x)*np.exp(-x/.12)+rng.standard_normal(n)*np.exp(-x/.02)*.6+np.sin(2*np.pi*1760*x)*np.exp(-x/.08)*.4
add(fz/np.abs(fz).max(),9.8,g=.6)
# silence gate 6.8-7.0
gate=np.ones(N); a,b=int(6.8*SR),int(6.98*SR); gate[a:b]=0; gate[a-240:a]=np.linspace(1,0,240)
L*=gate; Rr*=gate
# fade end
L[-int(.03*SR):]*=np.linspace(1,0,int(.03*SR)); Rr[-int(.03*SR):]*=np.linspace(1,0,int(.03*SR))
m=max(np.abs(L).max(),np.abs(Rr).max()); L=np.tanh(L/m*1.3)*.89; Rr=np.tanh(Rr/m*1.3)*.89
d=(np.stack([L,Rr],1)*32767).astype('<i2')
with wave.open('sfx.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(d.tobytes())
