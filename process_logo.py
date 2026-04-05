import os
from PIL import Image, ImageFilter
from collections import Counter

def improve_logo_quality():
    try:
        input_path = 'portfolio/public/brand-logo.png'
        orig_path = 'brand-logo.png'
        if not os.path.exists(orig_path):
            orig_path = input_path
            
        img = Image.open(orig_path).convert("RGBA")
        width, height = img.size
        pixels = img.load()
        
        # Sample colors from a grid in the top-left corner
        sample_size = 30
        corner_colors = []
        for y in range(sample_size):
            for x in range(sample_size):
                corner_colors.append(pixels[x, y][:3])
        
        # Use Counter to find the most frequent colors
        color_counts = Counter(corner_colors)
        # Most common background colors in the corner
        most_common = color_counts.most_common(2)
        bg_colors = [c[0] for c in most_common if c[1] > (sample_size * sample_size / 20)]
        
        print(f"Detected background colors: {bg_colors}")
        
        # Threshold for better edge matching
        def is_bg(p, bgs, threshold=40):
            return any(all(abs(p[i] - bg[i]) < threshold for i in range(3)) for bg in bgs)
            
        new_img = Image.new("RGBA", (width, height), (0,0,0,0))
        new_pixels = new_img.load()
        
        for y in range(height):
            for x in range(width):
                p = pixels[x, y]
                if is_bg(p, bg_colors):
                    new_pixels[x, y] = (0, 0, 0, 0)
                else:
                    new_pixels[x, y] = p
                    
        # Feathering with a very small radius for sharpness
        alpha = new_img.getchannel('A')
        alpha_blurred = alpha.filter(ImageFilter.GaussianBlur(radius=0.4))
        new_img.putalpha(alpha_blurred)
        
        bbox = new_img.getbbox()
        if bbox:
            img_trimmed = new_img.crop(bbox)
            
            # Upscale to ensure "high quality" on Retina screens
            # Aim for ~512px height if smaller
            target_height = 512
            if img_trimmed.height < target_height:
                scale = target_height / img_trimmed.height
                new_size = (int(img_trimmed.width * scale), target_height)
                img_trimmed = img_trimmed.resize(new_size, Image.Resampling.LANCZOS)
                print(f"Upscaled logo to {new_size} for higher quality display.")
            
            img_trimmed.save(input_path, optimize=True)
            print(f"Success: High quality logo saved to {input_path}")
            
            # Update favicons
            img_trimmed.resize((32, 32), Image.Resampling.LANCZOS).save('portfolio/public/favicon.png')
            img_trimmed.resize((192, 192), Image.Resampling.LANCZOS).save('portfolio/public/apple-touch-icon.png')
        else:
            print(f"Error: Nothing found")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    improve_logo_quality()
