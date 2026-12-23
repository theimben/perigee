# Cuts Chertsey out of the OpenStreetMap road data published by the CyIPT project
# (github.com/cyipt/cyipt-bigdata, osm-raw/SloughandHeathrow, British National Grid metres).
# Map data (c) OpenStreetMap contributors, Open Database Licence. In: /tmp/SloughandHeathrow.pkl (see rd.py)
import pickle, json, numpy as np
E0,N0=504050,166650; X0,X1,Z0,Z1=-1850,1960,-1360,1680
D=pickle.load(open('/tmp/SloughandHeathrow.pkl','rb')); CL={'motorway':0,'primary':1,'primary_link':1,'secondary':2,'secondary_link':2,'tertiary':2,'unclassified':3,'residential':3,'living_street':3}
names=[];out=[]
def cut(q):
    # split where the line leaves the box
    r=[];c=[]
    ins=lambda p:X0<=p[0]<=X1 and Z0<=p[1]<=Z1
    for i,p in enumerate(q):
        if i and ins(p)!=ins(q[i-1]):
            a,b=(q[i-1],p); lo,hi=0.,1.
            for _ in range(40):
                m=(lo+hi)/2; w=a+(b-a)*m
                if ins(w)==ins(a): lo=m
                else: hi=m
            c.append(a+(b-a)*lo)
            if not ins(p): r.append(c); c=[]
        if ins(p): c.append(p)
    if len(c)>1: r.append(c)
    return [np.array(x) for x in r if len(x)>1]
for k,g in enumerate(D['geometry']):
    h=D['highway'][k]; n=D['name'][k] or ''
    if h not in CL: continue
    for q in (g if isinstance(g,list) else [g]):
        q=np.stack([q[:,0]-E0,N0-q[:,1]],1)
        for c in cut(q): out.append([CL[h],n,[[round(float(x)*2)/2,round(float(z)*2)/2] for x,z in c]])
json.dump(out,open('/home/claude/game/tools/chertsey.json','w'),separators=(',',':')); print(len(out),sum(len(w[2]) for w in out))
