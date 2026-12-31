export function modeIcon(mode){
  var house='<path d="M2 8 7 3.5 12 8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linecap="round"/><path d="M3.6 7v5.4h6.8V7" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linejoin="round"/>';
  if(mode==="1")return '<svg width="34" height="26" viewBox="0 0 14 14" aria-hidden="true"><g transform="translate(0,1)">'+house+'</g></svg>';
  if(mode==="samping")return '<svg width="44" height="26" viewBox="0 0 28 14" aria-hidden="true"><g transform="translate(0,1)">'+house+'</g><g transform="translate(14,1)">'+house+'</g></svg>';
  return '<svg width="34" height="34" viewBox="0 0 16 24" aria-hidden="true"><g transform="translate(1,0) scale(.85)">'+house+'</g><g transform="translate(1,11) scale(.85)">'+house+'</g></svg>';
}
