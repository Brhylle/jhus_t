import type { Picture } from '@sveltejs/enhanced-img';

const modules = import.meta.glob<Picture>(
	'../assets/certificates/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
	{
		eager: true,
		query: { enhanced: true },
		import: 'default'
	}
);

export const CERTIFICATE_IMAGES: Record<string, Picture> = Object.fromEntries(
	Object.entries(modules).map(([filepath, picture]) => {
		const filename = filepath.split('/').pop() ?? '';
		const key = filename.replace(/\.[^.]+$/, '').toLowerCase();
		return [key, picture];
	})
);

export function getCertificateImage(imageKey: string): Picture | undefined {
	return CERTIFICATE_IMAGES[imageKey.toLowerCase()];
}
