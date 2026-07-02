import os
import struct

def extract_cur(file_path, output_dir):
    with open(file_path, 'rb') as f:
        data = f.read()
    
    if len(data) < 6:
        print(f"File too short: {file_path}")
        return
        
    reserved, resource_type, count = struct.unpack('<HHH', data[:6])
    if reserved != 0 or resource_type != 2:
        print(f"Not a valid CUR file (type={resource_type}): {file_path}")
        return
        
    print(f"Extracting {file_path} - Count: {count}")
    
    for i in range(count):
        entry_offset = 6 + i * 16
        if entry_offset + 16 > len(data):
            break
            
        width, height, color_count, reserved2, hotspot_x, hotspot_y, size, offset = struct.unpack(
            '<BBBBHHII', data[entry_offset:entry_offset+16]
        )
        
        # 0 width/height means 256
        if width == 0: width = 256
        if height == 0: height = 256
        
        img_data = data[offset:offset+size]
        
        # Determine format
        if img_data.startswith(b'\x89PNG\r\n\x1a\n'):
            ext = 'png'
        else:
            ext = 'bmp' # ICO/CUR DIB format
            
        base_name = os.path.splitext(os.path.basename(file_path))[0].replace(" ", "_")
        out_name = f"{base_name}_{width}x{height}_hotspot_{hotspot_x}_{hotspot_y}.{ext}"
        out_path = os.path.join(output_dir, out_name)
        
        with open(out_path, 'wb') as out_f:
            out_f.write(img_data)
            
        print(f"  -> Saved {out_name} (X={hotspot_x}, Y={hotspot_y}, format={ext})")

def main():
    cur_dir = '/Users/Kushagra/Desktop/Code/new_port/public/cursor'
    output_dir = '/Users/Kushagra/Desktop/Code/new_port/public/cursor/extracted'
    os.makedirs(output_dir, exist_ok=True)
    
    for name in os.listdir(cur_dir):
        if name.endswith('.cur'):
            extract_cur(os.path.join(cur_dir, name), output_dir)

if __name__ == '__main__':
    main()
