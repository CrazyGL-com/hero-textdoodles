import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextDoodlesHero(props) {
    const { before = 'We ship', wordA = 'premium', middle = 'design with a', wordB = 'smile', after = '.', doodleColor = '#ffd86b', textColor = '#ffffff', fontSize = 88, headingFontFamily = 'Caveat', headingFontWeight = '500', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '500';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", "Caveat", cursive` : '"Caveat", cursive';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-tdo-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(20, fontSize)}px`, color: textColor }, children: [_jsxs("span", { children: [before, " "] }), _jsxs("span", { className: "crazygl-tdo-circled", children: [_jsx("span", { children: wordA }), _jsx("svg", { className: "crazygl-tdo-circle", viewBox: "0 0 200 100", preserveAspectRatio: "none", "aria-hidden": "true", children: _jsx("path", { d: "M 20 50 C 20 20, 180 20, 180 50 C 180 80, 20 80, 20 50 Z", fill: "none", stroke: doodleColor, strokeWidth: "3", strokeLinecap: "round" }) })] }), _jsxs("span", { children: [" ", middle, " "] }), _jsxs("span", { className: "crazygl-tdo-underlined", children: [_jsx("span", { children: wordB }), _jsx("svg", { className: "crazygl-tdo-underline", viewBox: "0 0 200 24", preserveAspectRatio: "none", "aria-hidden": "true", children: _jsx("path", { d: "M 5 18 C 50 6, 100 22, 150 10 S 195 18, 195 14", fill: "none", stroke: doodleColor, strokeWidth: "3", strokeLinecap: "round" }) })] }), _jsx("span", { children: after })] }) })] }));
}
export default function TextDoodles(props) { return _jsx(CrazyGLWrapper, { hero: TextDoodlesHero, metadata: metadata, ...props }); }
export { metadata };
