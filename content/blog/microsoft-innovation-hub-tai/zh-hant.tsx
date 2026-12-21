export default function Post() {
  return (
    <>
      <p>
        Hi! 我是 Sally Chen 陳郁婷，目前在 Microsoft Innovation Hub 擔任
        Technical Architect
        Intern，這篇文章會跟大家分享我在微軟的實習經驗與面試紀錄 🙌
      </p>
      <aside>
        以下內容純屬個人心得分享，不代表微軟創新中心或台灣微軟未來生涯體驗計劃的立場。
      </aside>

      <h2>背景</h2>
      <p>在開始分享之前，先跟大家簡單介紹一下自己，我申請時的背景如下：</p>
      <ul>
        <li>台大資管系大四</li>
        <li>Research Assistant @FinDA Lab, NTU</li>
        <li>Application Consultant Intern @PwC Taiwan</li>
        <li>Operations Intelligence Intern @DBS Bank</li>
        <li>Project Member @NTU Data Analytics Club</li>
      </ul>

      <h2>面試紀錄</h2>
      <p>
        接下來會分享我當初的面試過程，提醒大家面試內容會根據職位、部門、與申請屆數而有所差異，我的經歷不會全然與未來的面試流程相同喔～
      </p>

      <h3>1. 電話面試</h3>
      <p>
        在這個環節中會遇到面試基本題，包括自我介紹、申請動機、為什麼要選你等。建議在投遞履歷後就先行擬打，且準備好中文與英文版本，以免接到電話時語塞，並隨時留意陌生來電。
      </p>

      <h3>2. 人資面試</h3>
      <p>通常以個人、線上形式進行，其中包含以下三個部分</p>
      <ul>
        <li>
          <strong>資訊相關知識解釋：</strong>
          人資會請你說明某些資料結構、演算法，或各種其他基礎知識，例如請解釋何為
          Merge
          Sort。我當初在這關的目標是要「以清楚且完整的方式讓非技術背景的人也能夠理解這個知識」，而我的準備方式是直接拿出大一大二資訊相關的必修來複習。
        </li>
        <li>
          <strong>過往經歷與行為面試：</strong>
          接下來會聊聊你履歷上提及的經歷、軟實力相關的問題、以及申請動機等。這個部分的重點是要對自己的經歷足夠熟悉，並且能夠流暢地表達出具有說服力的故事。
        </li>
        <li>
          <strong>志願媒合：</strong>
          最後人資會請你排序實體面試的部門志願，建議在這之前可以多瀏覽實習計劃的各種
          Social Media ，包含 Medium、Podcast、YouTube
          等，上面有很多學長姐的精彩分享。選對部門很重要，要找到自己有興趣且足夠適合的部門才有機會在後續的篩選中脫穎而出！
        </li>
      </ul>

      <h3>3. 實體面試</h3>
      <p>通常以個人、實體形式進行，其中包含以下三個部分</p>
      <ul>
        <li>
          <strong>白板題：</strong>我當時遇到三題 Easy 到 Medium 的 LeetCode
          考題，過程中可以問問題，直接在筆電上撰寫程式碼且語言不限，作答結束後面試官請我說明思路，如果沒有順利寫出來，可以盡量趁這個時候用口述的方式彌補。
        </li>
        <li>
          <strong>Technical Questions：</strong>我遇到的題目包含
          Database、Artificial Intelligence、Computer Networks、與 Cloud
          Computing 等領域，其中我認為 AI
          與雲端運算是必考題（也是跟平時工作內容最相關的！），其他考題可能就會以履歷上有提及的技術為出發點去考。
        </li>
        <li>
          <strong>Behavioral Questions：</strong>
          都是經典行為面試考題，內容我就不多加贅述，跟網路上與行為面試相關的範例試題差不多。但值得一提的是，我認為這裡可以想辦法讓自己的回答更吻合部門特質，例如在微軟創新中心工作時會與客戶互動，因此我會強調自己的溝通能力、活動籌備經歷、人格特質等。
        </li>
      </ul>

      <h2>部門介紹</h2>
      <p>
        我所在的部門是{" "}
        <a
          href="https://www.microsoft.com/en-us/hub"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Visit"
        >
          Microsoft Innovation Hub
        </a>{" "}
        微軟創新中心，主要是在為重要客戶提供顧問服務與技術諮詢，包括架構設計與
        Prototype
        實作等，也會接待外賓並展示微軟最新技術。這是一個比較特別的部門，不是每個辦公室都有微軟創新中心，全球只有約
        40+ 個據點，而台北辦公室就是其中一個！
      </p>
      <p>
        BTW 過去這個部門的名稱是 Microsoft Technology Center
        (MTC)，在去年正式改名為 Microsoft Innovation
        Hub，如果你有在網路上看到關於 MTC 的分享也是在講同一個部門喔～
      </p>

      <h2>工作內容</h2>

      <h3>1. Proof of Concept (PoC)</h3>
      <p>
        Hub TAI 會協助部門內的技術架構師，根據客戶需求參與 Proof of Concept
        概念驗證專案，利用微軟的各種服務來實作 Prototype。有時候專案會偏向
        Research 性質，例如我曾經為中研院的客戶研究如何在 Azure
        上微調及部署小語言模型 Small Language
        Model，並提出各種方法間的比較，最後教導客戶使用這些方法；又或者偏向
        Development 性質，例如我曾接觸過 Multi-agent 系統設計與開發，利用
        AutoGen 與 Azure 為公部門設計智慧化政務系統，除此之外，也曾開發過與
        Copilot 和 Graph API 結合的 Teams
        聊天機器人等。但不論是什麼性質的專案，我這一年幾乎都圍繞在跟 AI 和 Azure
        相關的主題上。
      </p>

      <h3>2. Customer Tour</h3>
      <p>
        微軟創新中心會負責接待外賓，通常對象會是可以帶來高價值、高影響力的 VIP
        客戶。在這個環節中，正職會展示微軟的最新技術，實習生則是擔任輔助的角色。雖然是輔助者，但仍然需要了解
        Demo
        的場景、技術、以及其可以帶來的效益，才能夠幫忙講解與回答客戶的問題，有時正職也會視情況安排合適的場次給實習生分享。
      </p>

      <h3>3. Technical Support</h3>
      <p>
        剩餘時間實習生也會負責各種技術支援，包含技術文件撰寫、Demo Kit
        環境架設與落地、硬體設備維護與巡查、SharePoint 網站維護等。
      </p>

      <h2>申請建議</h2>
      <ol>
        <li>
          TAI
          的工作內容並不局限於程式設計與技術開發，在履歷中除了技術相關的專業經歷之外，可以多利用活動經歷來呈現軟實力，包括團隊合作、領導力、公眾演說、活動統籌等，我覺得都會是很加分的亮點！
        </li>
        <li>
          在申請前可以多參與微軟舉辦的活動，例如校園分享會、校園大使、各種工作坊、甚至考取證照等，這些會讓你在面試與撰寫履歷時有很多故事，也能展現你想進入微軟工作的決心。
        </li>
        <li>
          通常實習計劃採先到先審，早點投遞申請真的有差，事先準備好履歷與作品集可以幫助你捷足先登！
        </li>
      </ol>

      <p>
        謝謝你看到這裡，如果有其他問題歡迎透過{" "}
        <a
          href="https://www.linkedin.com/in/yu-ting-sally-chen-8b237b251/"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Visit"
        >
          LinkedIn
        </a>{" "}
        聯繫我～👋
      </p>
    </>
  );
}
