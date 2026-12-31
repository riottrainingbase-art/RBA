import Image from "next/image";
import {ChinaWechatActions} from "./china-wechat-actions";
export function ChinaWechatContact({compact=false}:{compact?:boolean}){
 return <section id="wechat" aria-labelledby="wechat-title" className="my-8 scroll-mt-24 rounded-xl border border-[#b8d9c8] bg-[#f0faf4] p-5 text-[#102d22] sm:p-8">
  <div className="grid items-start gap-6 sm:grid-cols-[216px_1fr]">
   <div className="mx-auto w-full max-w-[216px] rounded-lg bg-white p-2">
    <Image src="/rba-wechat-qr.png" alt="RBA代表Masato的微信好友二维码" width={750} height={750} unoptimized className="h-auto w-full"/>
    <p className="my-1 text-center text-xs font-bold">扫码添加微信好友</p>
   </div>
   <div><p className="text-xs font-black tracking-widest text-[#047847]">RBA / WECHAT</p><h2 id="wechat-title" className="mt-2 text-2xl font-black sm:text-3xl">微信直接咨询</h2>
    <p className="mt-3 leading-7">RBA代表西尾优人（Masato）的业务联系微信。中国大陆家长、教练及球队负责人可用中文咨询。</p>
    <p className="mt-3 font-bold">微信号：<span className="select-all rounded bg-white px-3 py-1 text-lg">JPNentry</span></p>
    <ChinaWechatActions/>
    <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6"><li>手机用户可长按二维码识别，或保存图片后在微信扫一扫中选择相册。</li><li>也可复制微信号，在微信「添加朋友」中搜索 JPNentry。</li><li>添加时请备注 RBA、您的城市、身份与咨询项目。</li></ol>
    {!compact&&<p className="mt-3 text-sm leading-6">这是代表的业务联系账号，不是微信公众号或微信支付账号。不通过微信私聊收取活动费；正式报名及付款请使用RBA官方渠道。请勿在聊天中提交未成年人的护照、病史或银行卡资料。</p>}
    <p className="mt-4 text-sm leading-6">如无法使用微信或外部表单，欢迎发送电子邮件：<a className="break-all font-bold underline" href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>。</p>
    <p className="mt-3 text-sm">在微信内打开官网后，可使用右上角菜单分享给朋友或朋友圈。</p>
   </div>
  </div>
 </section>
}
