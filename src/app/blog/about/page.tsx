import { BlogNavbar } from "@/app/components/blog/BlogNavbar";
import { SectionTitle } from "@/app/components/SectionTitle";
import { BackgroundDecor } from "@/app/components/BackgroundDecor";
import { ContactItem } from "@/app/components/ContactItem";

const contacts = [
  {
    title: "github",
    handle: "Andromeda0105",
    href: "https://github.com/Andromeda0105",
    icon: "",
  },
  {
    title: "instagram",
    handle: "@andromeda_0501",
    href: "https://www.instagram.com/andromeda_0501",
    icon: "",
  },
  {
    title: "email",
    handle: "0501dylan.andromeda@gmail.com",
    href: "mailto:0501dylan.andromeda@gmail.com",
    icon: "",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-pink-mist text-main">
      <BackgroundDecor detail={true}/>
      <BlogNavbar />

      <section className="relative z-10 min-h-screen px-4 py-10">
        <SectionTitle>about Me</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body-big text-of-text">
            hello，我是洪德朗，常見的handle是Andoromeda，但是因為很常被取走通常會變成4ndromeda，來源是因為我大學想要一個很帥的handle就想說拿星座來取名了。<br/>
            現在比較有興趣的領域是資訊安全，但是完全新手一個，還需要學習非常多東西，另外在資訊領域外對物理也有興趣，也有在學習日文。<br/>
            除了課業以外的興趣大概就是遊戲和動畫，現在有在玩ff14和快打旋風6，動畫就隨緣著看。有時候會隨緣運動，但就是跑跑步或游泳之類簡單的。<br/>
            現在想學的東西是畫畫，希望有一天可以學會。
          </p>
        </div>
        <SectionTitle className="mt-8">about this site</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body-big text-of-text">
            因為想要一個地方可以寫一些東西(廢文)所以想架一個blog，但是網路上沒有一個我喜歡的架構，就只能自己寫一個，既然要寫那就乾脆把個人網站也一起寫一寫好了，所以這個網站就誕生了。
          </p>
        </div>

        <SectionTitle>contact</SectionTitle>
        <div className="mx-auto mt-10 w-[700px] max-w-full">
          <div className="mx-auto overflow-hidden rounded-lg border-2 border-of-stroke bg-[#ffeef4]/50">
            {contacts.map((contact) => (
              <ContactItem key={contact.title} {...contact} />
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
