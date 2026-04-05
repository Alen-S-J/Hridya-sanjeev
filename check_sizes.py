from PIL import Image
img = Image.open('brand-logo.png')
print(f'Original size: {img.size}')
img_trimmed = Image.open('portfolio/public/brand-logo.png')
print(f'Trimmed size: {img_trimmed.size}')
