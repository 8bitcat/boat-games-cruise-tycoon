# lägger skärmbilder bredvid varandra: ihop.py ut.png bredd a.png b.png …
import sys
from PIL import Image
u,b,*f=sys.argv[1:];b=int(b);im=[Image.open(x).convert('RGB') for x in f];im=[i.resize((b,round(i.height*b/i.width)),Image.LANCZOS) for i in im]
ut=Image.new('RGB',((b+6)*len(im),max(i.height for i in im)),'white')
for k,i in enumerate(im): ut.paste(i,(k*(b+6),0))
ut.save(u)
