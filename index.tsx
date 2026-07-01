import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function TextDoodlesHero(props: HeroComponentProps & Record<string, any>) {
	const { before = 'We ship', wordA = 'premium', middle = 'design with a', wordB = 'smile', after = '.',
		doodleColor = '#ffd86b',
		textColor = '#ffffff', fontSize = 88,
		headingFontFamily = 'Caveat', headingFontWeight = '500',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '500';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700'] }); } catch { /* */ } }, [headingFontFamily]);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", "Caveat", cursive` : '"Caveat", cursive';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-tdo-h" style={{ fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(20, fontSize)}px`, color: textColor }}>
					<span>{before} </span>
					<span className="crazygl-tdo-circled">
						<span>{wordA}</span>
						<svg className="crazygl-tdo-circle" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
							<path d="M 20 50 C 20 20, 180 20, 180 50 C 180 80, 20 80, 20 50 Z" fill="none" stroke={doodleColor} strokeWidth="3" strokeLinecap="round" />
						</svg>
					</span>
					<span> {middle} </span>
					<span className="crazygl-tdo-underlined">
						<span>{wordB}</span>
						<svg className="crazygl-tdo-underline" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true">
							<path d="M 5 18 C 50 6, 100 22, 150 10 S 195 18, 195 14" fill="none" stroke={doodleColor} strokeWidth="3" strokeLinecap="round" />
						</svg>
					</span>
					<span>{after}</span>
				</div>
			</crazygl-content>
		</>
	);
}

export default function TextDoodles(props: any) { return <CrazyGLWrapper hero={TextDoodlesHero} metadata={metadata as any} {...props} />; }
export { metadata };
