import ParticleBackground from "@/components/ParticleBackground";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl font-bold text-text-gold mb-4 mt-12"
      style={{ fontFamily: "'Noto Serif SC', serif" }}
    >
      {children}
    </h2>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-text-secondary leading-relaxed mb-4 text-sm md:text-base">
      {children}
    </p>
  );
}

const TRIGRAMS = [
  { name: "乾", symbol: "☰", nature: "天", attribute: "刚健", direction: "西北", family: "父" },
  { name: "坤", symbol: "☷", nature: "地", attribute: "柔顺", direction: "西南", family: "母" },
  { name: "震", symbol: "☳", nature: "雷", attribute: "动", direction: "东", family: "长男" },
  { name: "巽", symbol: "☴", nature: "风", attribute: "入", direction: "东南", family: "长女" },
  { name: "坎", symbol: "☵", nature: "水", attribute: "陷", direction: "北", family: "中男" },
  { name: "离", symbol: "☲", nature: "火", attribute: "丽", direction: "南", family: "中女" },
  { name: "艮", symbol: "☶", nature: "山", attribute: "止", direction: "东北", family: "少男" },
  { name: "兑", symbol: "☱", nature: "泽", attribute: "悦", direction: "西", family: "少女" },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen px-4 py-8">
      <ParticleBackground count={20} />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2 text-text-gold"
          style={{ fontFamily: "'Noto Serif SC', serif" }}
        >
          周易简介
        </h1>
        <p className="text-text-secondary text-center mb-8 text-sm">
          群经之首，大道之源
        </p>

        {/* 什么是周易 */}
        <SectionTitle>什么是周易</SectionTitle>
        <Paragraph>
          《周易》，又称《易经》，是中国最古老的经典之一，被誉为"群经之首，大道之源"。它是一部关于宇宙万物变化规律的哲学著作，同时也是一部占卜之书。"周"有周全、周期之意，"易"含变易、简易、不易三义。《周易》通过阴阳二元的排列组合，构建出一套完整的符号体系，用以描述天地万物的运行法则。
        </Paragraph>

        {/* 历史渊源 */}
        <SectionTitle>历史渊源</SectionTitle>
        <div className="space-y-4">
          <div className="flex gap-4 items-start p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <div className="text-2xl text-accent shrink-0">☰</div>
            <div>
              <h3
                className="text-text-gold text-sm font-medium mb-1"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                伏羲画卦
              </h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                相传远古时期，伏羲氏仰观天文、俯察地理，近取诸身、远取诸物，始作八卦，以通神明之德、以类万物之情。八卦的创立，标志着中华先民对宇宙规律最初的系统性认知。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <div className="text-2xl text-accent shrink-0">䷀</div>
            <div>
              <h3
                className="text-text-gold text-sm font-medium mb-1"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                文王演易
              </h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                商朝末年，周文王姬昌被囚于羑里，在狱中将八卦两两重叠，推演出六十四卦，并为每卦撰写卦辞、爻辞，形成了《周易》的主体内容。文王演易，将简单的八卦符号发展为一套完整的哲学体系。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <div className="text-2xl text-accent shrink-0">📜</div>
            <div>
              <h3
                className="text-text-gold text-sm font-medium mb-1"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                孔子作传
              </h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                春秋时期，孔子晚年好《易》，韦编三绝，为《周易》作《十翼》（即《易传》），包括《彖传》《象传》《系辞传》《文言传》《说卦传》《序卦传》《杂卦传》等，从哲学高度阐释了《周易》的义理，使其从占卜之书升华为哲学经典。
              </p>
            </div>
          </div>
        </div>

        {/* 核心概念 */}
        <SectionTitle>核心概念</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent font-medium mb-2">阴阳</h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              阴阳是《周易》最基本的概念。阳爻（⚊）代表刚健、积极、光明；阴爻（⚋）代表柔顺、消极、幽暗。万事万物皆由阴阳二气交感而生，阴阳互根、相互转化，构成了宇宙运行的根本动力。
            </p>
          </div>
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent font-medium mb-2">八卦</h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              八卦由三个爻组成，分别象征天地间八种基本自然现象：天（乾）、地（坤）、雷（震）、风（巽）、水（坎）、火（离）、山（艮）、泽（兑）。八卦是理解六十四卦的基础。
            </p>
          </div>
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent font-medium mb-2">六十四卦</h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              将八卦两两重叠，得到六十四卦，每卦六爻。六十四卦涵盖了天地万物一切可能的变化情状，从乾坤开始，到既济未济结束，构成一个完整的变化循环。
            </p>
          </div>
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent font-medium mb-2">爻与变</h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              每卦由六爻组成，自下而上排列。爻分老阳、少阳、少阴、老阴四种。"老"者为动爻，阳极变阴、阴极变阳，体现了《周易》"穷则变，变则通"的核心思想。
            </p>
          </div>
        </div>

        {/* 八卦介绍 */}
        <SectionTitle>八卦一览</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TRIGRAMS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col items-center gap-2 p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10"
            >
              <span className="text-3xl text-accent">{t.symbol}</span>
              <span
                className="text-lg text-text-gold font-bold"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {t.name}
              </span>
              <div className="text-center text-xs text-text-secondary space-y-0.5">
                <p>象征：{t.nature}</p>
                <p>属性：{t.attribute}</p>
                <p>方位：{t.direction}</p>
                <p>家庭：{t.family}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 占卜方法 */}
        <SectionTitle>占卜方法</SectionTitle>
        <div className="space-y-3">
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent-cyan font-medium text-sm mb-1">
              蓍草法（大衍之数）
            </h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              最古老的占卜方法，以五十根蓍草为工具，经过分二、挂一、揲四、归奇四个步骤，十八次变化得出一卦。过程庄重繁复，被视为最正统的起卦方式。
            </p>
          </div>
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent-cyan font-medium text-sm mb-1">
              铜钱法（三枚铜钱）
            </h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              以三枚铜钱代替蓍草，每次抛掷三枚铜钱，根据正反面组合确定一爻的阴阳与动静。共摇六次成一卦，是民间最流行的起卦方法。
            </p>
          </div>
          <div className="p-4 bg-bg-secondary/30 rounded-lg border border-text-secondary/10">
            <h3 className="text-accent-cyan font-medium text-sm mb-1">
              梅花易数
            </h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              由宋代邵康节发明，可以用数字、时间、方位等任意事物起卦。其核心理念是"万物皆有数"，善于在日常生活中随机取象，灵活变通。
            </p>
          </div>
        </div>

        {/* 现代意义 */}
        <SectionTitle>周易的现代意义</SectionTitle>
        <Paragraph>
          《周易》不仅是一部古老的占卜典籍，更是一部蕴含深邃哲理的智慧之书。它所揭示的阴阳互补、物极必反、与时偕行等思想，对现代人的生活与决策仍有深刻的启示。在管理学、决策学、系统论等现代学科中，都能找到《周易》思想的影子。
        </Paragraph>
        <Paragraph>
          学习《周易》，不在于预测未来，而在于理解变化的规律。正如《系辞传》所言："一阴一阳之谓道。"理解阴阳变化之道，便能在纷繁复杂的世界中，找到属于自己的方向与智慧。
        </Paragraph>

        <div className="text-center py-12">
          <a
            href="/divine"
            className="inline-block px-8 py-3 rounded-full text-sm font-medium
              bg-gradient-to-r from-accent to-accent-purple text-white
              hover:shadow-lg hover:shadow-accent/25 hover:scale-105
              transition-all duration-300"
          >
            开始占卜体验
          </a>
        </div>
      </div>
    </main>
  );
}
