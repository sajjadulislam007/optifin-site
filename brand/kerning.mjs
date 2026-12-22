// Kerning of Hanken Grotesk at weights 500 and 600, in font units (1000 per em).
// Measured in Chrome from the site's own font file on 2026-12-22, because the
// font library used by build.mjs does not read kerning. Format: <value> then
// the letter pairs that get it, two characters each.
const K500 =
  "<-31>ACAGAOAQBVDAOARVSYZCZGZOZQ<-95>ATTA<-27>AUVwWuh’kckdkeklkokqrcrdrerorq<-83>AVFAVAYcYdYeYoYqYs<-74>AWTuWA<-92>AYTaTcTdTeToTqTsYA<-1>AcAdAeAoAqBfBtQwRaR’cvcyc/p’ws<-41>AfDTRY<-9>AlBxG’KJRvRybzotr/svsyzczdzezozq<-48>AtA’OXYw<-56>AvAyf.<-47>AwLtWaXCXGXOXQfi<-22>BTDWPgrg<-24>BWZfbx<-20>BXCXlfrl<-42>BYLfXt<-12>BvByCVFfFtXJevexeyra<-6>BwEcEdEeEoEqE’JZUZZ’b/owvawgya<-3>B/S/Xao’pvpyp/<-8>B’D/EJESFCFGFOFQLcLdLeLoLqO/PSRwfsf/ltofvsv/w/ysy/<-10>CAEfF/GvGyJ,P/QJT/U,V/WvWyW/gcgdgegogqhttctdtetotq<-7>CTJ/PYRuU/Zuawgahwkumwnw<-23>CYEvEyGWRWSVVvVy<-2>CsKaQUQvQyQ’RfRlRtWfWtbwcxewe/e’kapwswsxwcwdwewowqxa<-5>CzC/OSRBRDRERFRHRIRKRLRMRNRPRRSTpx<-4>DSECEGEOEQJXQBQDQEQFQHQIQKQLQMQNQPQRUXXUZSefeto/xg<-36>DVFmFnFpFrQWYfb’<-50>DXKtOYYxY,<-53>DYWg<-29>DZFwGTOZPcPdPePoPqSt<-25>D,FSLUO,fcfdfefofq<-11>EtY/gsoz<-15>" +
  "EwKSKuQSRSSxWwX’bvbyovoyrsvcvdvevovqycydyeyoyq<-38>FJTtWmWnWpWr<-40>FaWJv,y,<-30>FcFdFeFoFqSfS’<-37>FgFzOTTCTGTOTQVJXfYSYt<-39>FsLCLGLOLQ<-26>FuJAKcKdKeKoKqUAZtl’oxxcxdxexoxq<-34>FvFyOVVCVGVOVQ<-46>FxZvZy<-62>F,<-33>GVSvSyWzYJ<-45>GYZw<-49>KCKGKOKQQVT,VzV,WsYCYGYOYQr,<-43>KfW,fl<-69>KvKyVcVdVeVoVqVsff<-61>Kw<-21>K’OWRcRdReRoRqWCWGWOWQWS<-117>LT<-109>LV<-101>LW<-115>LY<-86>LvLy<-55>Lw<-59>L’PJf,<-82>PA<-19>PXRTbf<-16>PZTSWxXSXu<-13>Paavayhvhymvmynvnyvgyg<-18>PsRUSwVfVtbtfg<-63>P,<-52>QTWcWdWeWoWq<-64>QYTvTyYu<-17>RCRGRORQSW<-14>RJSXZcZdZeZoZqhf<-32>TJ<-35>Tfw,<-89>Tg<-85>TmTnTpTr<-68>TwVaVg<-70>Tx<-88>Tz<-28>VSVxXcXdXeXoXq<-57>VmVnVpVr<-44>VuYvYy<-65>XvXy<-60>Xw<-81>Ya<-80>Yg<-78>YmYnYpYr<-71>Yz<-100>r.<-110>//";

const K600 =
  "<-32>ACAGAOAQOA<-94>ATTA<-26>AUJAKcKdKeKoKqS’UAVw<-85>AVVA<-76>AWWA<-93>AYYA<-3>AcAdAeAoAqBfDSECEGEOEQJXQBQDQEQFQHQIQKQLQMQNQPQRQ’RlUXXUZSefetp’swxaxg<-39>AfLf<-8>AlEtGvGyJ,U,hto/<-48>AtKCKGKOKQOXQTWaYCYGYOYQYu<-57>AvAyVmVnVpVr<-49>AwA’DXOYT,VzYxr,<-18>BTPXRTRUSwr/<-30>BVOTTCTGTOTQYJ<-23>BWCYFSGWO,SVZf<-20>BXCXF/OWP/VfVtV/WCWGWOWQWufcfdfefofqlfrl<-41>BYKfZvZwZy<-2>BtQwRaR’cvcyc/ws<-12>BvByCVPZXJXuhf<-7>BwB/EfG’PSawbzhwmwnwotowpvpyp/wgzczdzezozq<-10>BxC/PaRwpxsvsytctdtetotq<-6>B’EJESFCFGFOFQLcLdLeLoLqPYS/fsltofo’vaya<-11>CAKuRvRyX’ZcZdZeZoZqb/gcgdgegogqgsra<-5>CTCsRuWfXaZuZ’e/gakakuwcwdwewowq<-4>CzEcEdEeEoEqE’JZKaOSQUQvQyRBRDRERFRHRIRKRLRMRNRPRRRfRtSTUZWtbwcxewe’pwsx<-31>DAFvFyLCLGLOLQSYTf<-34>DTVJWz<-35>DVFgFmFnFpFrw,<-21>DWEvEyPgT/WS<-52>DYf.<-25>DZOZRW<-22>D,GTRcRdReRoRqVvVyY/rg<-16>D/KS" +
  "K’O/PsSxWxbfbvbyf/ovoyvcvdvevovqw/ycydyeyoyq<-14>EwSXTSWwavayexhvhymvmynvnyvgyg<-83>FAPAYcYdYeYoYqYs<-33>FJGVOVRVSvSyTtVCVGVOVQVu<-38>FaFsQWWmWnWpWrXfYSYfYt<-29>FcFdFeFoFqXcXdXeXoXqkckdkekokq<-9>FfFtKJQJWvWyozvsys<-19>FuLUW/<-27>FwStZCZGZOZQh’kloxrcrdrerorqxcxdxexoxq<-43>FxRYXt<-36>Fzb’<-62>F,Kw<-45>GY<-15>J/QSRSU/btrs<-51>KtQVY,<-70>KvKyVs<-114>LTLY<-108>LV<-100>LWr.<-44>LtW,YvYyfi<-82>LvLy<-53>LwPJTvTyWcWdWeWoWq<-59>L’<-28>PcPdPePoPqSfTJVSVx<-63>P,<-66>QY<-17>RCRGRORQSWXSv/y/<-13>RJeveyfg<-89>TaTcTdTeToTqTs<-86>Tg<-77>TmTnTpTr<-56>TuTwf,<-58>Tx<-78>TzYmYnYpYr<-68>VaVg<-69>VcVdVeVoVq<-50>V,Ws<-37>WJfl<-54>Wg<-47>XCXGXOXQYw<-64>XvXy<-60>Xw<-81>Ya<-80>Yg<-71>Yz<-24>Ztbxl’<-67>ff<-40>v,y,<-110>//";

function parse(s) {
  const map = new Map();
  for (const [, value, pairs] of s.matchAll(/<(-?\d+)>([^<]*)/g)) {
    if (pairs.length % 2) throw new Error(`Kerning group ${value} has an odd length`);
    for (let i = 0; i < pairs.length; i += 2) map.set(pairs.slice(i, i + 2), Number(value));
  }
  // The measurements above include the fi, fl and ff ligatures. Tracked text
  // does not use ligatures, so these pairs get their plain kerning instead.
  map.set("fi", -10);
  map.set("fl", -10);
  map.delete("ff");
  return map;
}

export const KERNING = { 500: parse(K500), 600: parse(K600) };
