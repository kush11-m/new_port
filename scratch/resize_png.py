import os
import re
from PIL import Image

def resize_cursors():
    src_dir = '/Users/Kushagra/Desktop/Code/new_port/public/cursor/extracted'
    out_dir = '/Users/Kushagra/Desktop/Code/new_port/public/cursor/extracted'
    
    # We target 32x32 pixels, which is standard cursor size
    target_w, target_h = 32, 32
    
    for name in os.listdir(src_dir):
        # Match only the extracted 64x64 PNGs
        match = re.match(r"(.+)_64x64_hotspot_(\d+)_(\d+)\.png", name)
        if not match:
            continue
            
        base_name = match.group(1)
        orig_hx = int(match.group(2))
        orig_hy = int(match.group(3))
        
        # Scale hotspot (integer division by 2)
        new_hx = orig_hx // 2
        new_hy = orig_hy // 2
        
        src_path = os.path.join(src_dir, name)
        img = Image.open(src_path).convert('RGBA')
        
        # Use NEAREST resampling to preserve pixelated 8-bit borders with 0 blur
        resized = img.resize((target_w, target_h), Image.Resampling.NEAREST)
        
        out_name = f"{base_name}_32x32_hotspot_{new_hx}_{new_hy}.png"
        out_path = os.path.join(out_dir, out_name)
        
        resized.save(out_path)
        print(f"Resized {name} -> {out_name} (Hotspot: X={new_hx}, Y={new_hy})")

if __name__ == '__main__':
    resize_cursors()
