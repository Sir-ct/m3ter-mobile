export const colors = {
    primaryOrange: "#EF7F2E",
    primaryGreen: "#3A7532",
    primaryBg: "#1E1E1E",
    grey1: "#999B99",
    textLightGrey: "#E7E7E7"
}

export function hexToRgbA(hex: string, alpha: string | number){
    let c: any;
    if(/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)){
        c= hex.substring(1).split('');
        if(c.length== 3){
            c= [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c= '0x'+c.join('');
        return 'rgba('+[(c>>16)&255, (c>>8)&255, c&255].join(',')+',' + alpha +')';
    }
    throw new Error('Bad Hex');
}