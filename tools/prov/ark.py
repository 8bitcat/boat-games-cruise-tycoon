# kontaktark: python tools/prov/ark.py ut.jpg kolumner bredd bild...
import sys
from PIL import Image
ut,k,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); I=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
I=[i.resize((b,round(i.height*b/i.width)),Image.LANCZOS) for i in I]; h=max(i.height for i in I); r=-(-len(I)//k)
A=Image.new('RGB',(k*(b+6),r*(h+6)),(40,40,40))
for n,i in enumerate(I): A.paste(i,(n%k*(b+6),n//k*(h+6)))
A.save(ut,quality=88)
