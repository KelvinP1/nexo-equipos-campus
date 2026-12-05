export default function NetworkArt() {
  return <svg className="network-art" viewBox="0 0 600 470" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="nexo-top" x1="140" y1="90" x2="420" y2="350" gradientUnits="userSpaceOnUse"><stop stopColor="#502ac2"/><stop offset="1" stopColor="#100b27"/></linearGradient>
      <linearGradient id="nexo-side" x1="200" y1="200" x2="360" y2="400" gradientUnits="userSpaceOnUse"><stop stopColor="#352067"/><stop offset="1" stopColor="#080611"/></linearGradient>
      <linearGradient id="nexo-core" x1="250" y1="55" x2="370" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#8e53ff"/><stop offset=".5" stopColor="#4920b0"/><stop offset="1" stopColor="#171148"/></linearGradient>
      <linearGradient id="nexo-line"><stop stopColor="#985cff"/><stop offset="1" stopColor="#13b9ff"/></linearGradient>
      <filter id="nexo-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
      <radialGradient id="nexo-floor"><stop stopColor="#213bff" stopOpacity=".45"/><stop offset="1" stopColor="#213bff" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="310" cy="347" rx="280" ry="115" fill="url(#nexo-floor)"/>
    <g stroke="#39276a" strokeWidth="1.5"><path d="m65 296 245-136 236 136-245 138Z"/><path d="m65 296 236 135v23L65 319Z" fill="#0c091c"/><path d="m301 431 245-135v23L301 454Z" fill="#100b24"/></g>
    <g stroke="url(#nexo-line)" strokeWidth="2"><path d="m150 301 150 85 150-85M299 386V259M150 301l151-86 149 86"/><path d="m150 301 150 85 150-85" filter="url(#nexo-glow)" strokeWidth="10"/></g>
    <g><path d="m208 212 98-55 98 55-98 57Z" fill="url(#nexo-top)" stroke="#6943d8"/><path d="m208 212 98 57v43l-98-57Z" fill="#1c103b" stroke="#392267"/><path d="m306 269 98-57v43l-98 57Z" fill="url(#nexo-side)" stroke="#392267"/></g>
    <path d="m239 107 67-38 68 38-68 39Z" fill="#8045dd" stroke="#b17aff" strokeWidth="2"/>
    <path d="m239 107 67 39v91l-67-39Z" fill="url(#nexo-core)" stroke="#7e43e3" strokeWidth="2"/>
    <path d="m306 146 68-39v91l-68 39Z" fill="#2e146b" stroke="#a05bff" strokeWidth="2"/>
    <path d="m239 198 67 39 68-39" stroke="#32bfff" strokeWidth="4" filter="url(#nexo-glow)"/><path d="m239 198 67 39 68-39" stroke="#38c6ff" strokeWidth="2"/>
    <g stroke="#c49aff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m260 147-10 7 10 18m21-17 10 18-10 7m-8-34-6 35"/><path d="m326 164 26-15m-26 31 26-15m-26 31 26-15"/></g>
    <g transform="translate(75 212)"><path d="m0 39 62-35 61 35-61 36Z" fill="#311261" stroke="#7039c4"/><path d="m0 39 62 36v43L0 82Z" fill="#190e33" stroke="#41206a"/><path d="m62 75 61-36v43l-61 36Z" fill="#241047" stroke="#7039c4"/><circle cx="62" cy="37" r="17" stroke="#a46cff" strokeWidth="3"/><path d="m52 39 8 7 15-19" stroke="#b88cff" strokeWidth="3"/></g>
    <g transform="translate(383 211)"><path d="m0 39 62-35 61 35-61 36Z" fill="#331661" stroke="#7039c4"/><path d="m0 39 62 36v43L0 82Z" fill="#190e33" stroke="#41206a"/><path d="m62 75 61-36v43l-61 36Z" fill="#241047" stroke="#7039c4"/><path d="m49 27 14-8 14 8v17l-14 8-14-8Z" stroke="#a872ff" strokeWidth="3"/><path d="m49 27 14 9 14-9m-14 9v16" stroke="#a872ff" strokeWidth="3"/></g>
    <g fill="#6ecbff"><circle cx="150" cy="301" r="4"/><circle cx="300" cy="386" r="4"/><circle cx="450" cy="301" r="4"/></g>
    <g fill="#9271de"><circle cx="152" cy="125" r="2"/><circle cx="435" cy="107" r="3"/><circle cx="492" cy="178" r="2"/><circle cx="95" cy="185" r="3"/></g>
  </svg>
}
