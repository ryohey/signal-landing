import { getPageLanguages, Language } from "./languages"

export interface LegalSection {
  title: string
  paragraphs: string[]
}

export interface LegalText {
  /** As in 2026-12-28 */
  updatedAt: string
  sections: LegalSection[]
}

type LegalPage = "/privacy" | "/terms"

const PRIVACY_UPDATED_AT = "2026-12-28"
const TERMS_UPDATED_AT = "2026-12-28"

/**
 * The privacy policy and the terms. They are kept apart from
 * `localization.ts`, because they are long and not written in every language.
 * Change `*_UPDATED_AT` together with the text, and every language at once.
 */
const texts: Record<LegalPage, Partial<Record<Language, LegalText>>> = {
  "/privacy": {
    en: {
      updatedAt: PRIVACY_UPDATED_AT,
      sections: [
        {
          title: "Signing up for the cloud service",
          paragraphs: [
            "When you sign up with your Google, GitHub or Apple account, we receive information from that account, such as your name and email address. We use it to sign you in and to create your profile.",
          ],
        },
        {
          title: "Songs you save and publish",
          paragraphs: [
            "Songs are sent to our servers when you save them to the cloud. We store them together with their names and the times they were saved. Only you can open them until you publish them.",
            "We also keep earlier versions of each song, so that you can go back to them. While you edit a song that is already in the cloud, the editor also sends changes that you have not saved yet, about once a minute, and keeps them as versions. Only you can open these versions, even when the song is published. When there are many, we remove some of the older ones. Versions that you name are kept.",
            "When you publish a song, anyone can see and play it, along with its description and tags and the name and bio of your profile. People can also open it in the editor or in an AI app and make their own changed copy. Your song stays as it is. We count how often published songs are played.",
          ],
        },
        {
          title: "Reports about songs",
          paragraphs: [
            "When you report a song, we store the reason, your comment and your account, so that we can look into it. The administrators are notified on Discord with the song, the reason and the comment, without your name.",
          ],
        },
        {
          title: "Using signal from AI apps such as ChatGPT and Claude",
          paragraphs: [
            "When you use signal in an AI app, that app sends us the song that its AI writes for you, such as its name, notes, instruments and tempo, and the changes you ask for. We do not ask for the rest of your conversation, your name or your email address, and you do not need an account.",
            "We use this only to show, play and change the song and to open it in the editor. The AI app handles your conversation under its own privacy policy.",
            "These songs are stored without your name or account and deleted about 30 days after they were made. When you change a song, the new version is stored for 30 days of its own. Anyone who has the link to a song can open it during this time, but we do not list it anywhere. To keep a song, open it in the editor and save it to your account. The saved copy is not deleted after 30 days.",
            "To play a song, your browser or app loads the sounds from the public file service jsDelivr. Google and jsDelivr can see your IP address when files are loaded from them, and the logs of our servers can contain it.",
          ],
        },
        {
          title: "Analytics and crash reports",
          paragraphs: [
            "We use Google Analytics to understand how our website and the editor are used. We use Sentry to collect error reports when the editor fails, and to measure how fast it loads for a small share of visits.",
          ],
        },
        {
          title: "Advertising",
          paragraphs: [
            "The front page shows an ad from Carbon Ads, which is loaded from their servers.",
          ],
        },
        {
          title: "Where data is stored",
          paragraphs: [
            "Accounts, songs and reports are stored with Firebase, a service of Google. We do not sell your data. We share it only with the services named on this page, as far as they need it to do their part, or when the law requires it.",
          ],
        },
        {
          title: "How long we keep data, and how to delete it",
          paragraphs: [
            "We keep your account and your songs until you delete them. You can delete single songs at any time, and their earlier versions are deleted with them. Deleting your account in the settings of the editor also deletes your profile, your songs and your reports.",
            "For questions and requests about your data, contact us through the support page.",
          ],
        },
      ],
    },
    fr: {
      updatedAt: PRIVACY_UPDATED_AT,
      sections: [
        {
          title: "Inscription au service cloud",
          paragraphs: [
            "Lorsque vous vous inscrivez avec votre compte Google, GitHub ou Apple, nous recevons des informations de ce compte, telles que votre nom et votre adresse e-mail. Nous les utilisons pour vous connecter et pour créer votre profil.",
          ],
        },
        {
          title: "Morceaux enregistrés et publiés",
          paragraphs: [
            "Les morceaux sont envoyés à nos serveurs lorsque vous les enregistrez dans le cloud. Nous les conservons avec leur nom et la date d'enregistrement. Vous seul pouvez les ouvrir tant que vous ne les publiez pas.",
            "Nous conservons aussi des versions antérieures de chaque morceau, pour que vous puissiez y revenir. Lorsque vous modifiez un morceau déjà présent dans le cloud, l'éditeur envoie aussi, environ une fois par minute, les modifications que vous n'avez pas encore enregistrées, et les conserve comme versions. Vous seul pouvez ouvrir ces versions, même si le morceau est publié. Lorsqu'elles sont nombreuses, nous supprimons une partie des plus anciennes. Les versions que vous nommez sont conservées.",
            "Lorsque vous publiez un morceau, tout le monde peut le voir et l'écouter, ainsi que sa description, ses tags, et le nom et la biographie de votre profil. Chacun peut aussi l'ouvrir dans l'éditeur ou dans une application d'IA et en faire une copie modifiée. Votre morceau reste inchangé. Nous comptons le nombre d'écoutes des morceaux publiés.",
          ],
        },
        {
          title: "Signalement de morceaux",
          paragraphs: [
            "Lorsque vous signalez un morceau, nous conservons le motif, votre commentaire et votre compte afin d'examiner le signalement. Les administrateurs sont avertis sur Discord avec le morceau, le motif et le commentaire, sans votre nom.",
          ],
        },
        {
          title:
            "Utilisation depuis des applications d'IA comme ChatGPT et Claude",
          paragraphs: [
            "Lorsque vous utilisez signal dans une application d'IA, celle-ci nous envoie le morceau que son IA écrit pour vous (nom, notes, instruments, tempo, etc.) et les modifications que vous demandez. Nous ne demandons ni le reste de votre conversation, ni votre nom, ni votre adresse e-mail, et vous n'avez pas besoin de compte.",
            "Nous utilisons ces données uniquement pour afficher, jouer et modifier le morceau et pour l'ouvrir dans l'éditeur. L'application d'IA traite votre conversation selon sa propre politique de confidentialité.",
            "Ces morceaux sont conservés sans votre nom ni votre compte, et supprimés environ 30 jours après leur création. Lorsque vous modifiez un morceau, la nouvelle version est conservée pendant 30 jours à son tour. Toute personne qui a le lien d'un morceau peut l'ouvrir pendant cette période, mais il n'apparaît dans aucune liste. Pour garder un morceau, ouvrez-le dans l'éditeur et enregistrez-le dans votre compte. La copie enregistrée n'est pas supprimée au bout de 30 jours.",
            "Pour jouer un morceau, votre navigateur ou votre application charge les sons depuis le service public de fichiers jsDelivr. Google et jsDelivr peuvent voir votre adresse IP lorsque des fichiers sont chargés depuis leurs serveurs, et les journaux de nos serveurs peuvent la contenir.",
          ],
        },
        {
          title: "Statistiques et rapports d'erreur",
          paragraphs: [
            "Nous utilisons Google Analytics pour comprendre comment notre site et l'éditeur sont utilisés. Nous utilisons Sentry pour recueillir des rapports lorsque l'éditeur rencontre une erreur, et pour mesurer son temps de chargement sur une petite partie des visites.",
          ],
        },
        {
          title: "Publicité",
          paragraphs: [
            "La page d'accueil affiche une publicité de Carbon Ads, chargée depuis leurs serveurs.",
          ],
        },
        {
          title: "Lieu de conservation des données",
          paragraphs: [
            "Les comptes, les morceaux et les signalements sont conservés avec Firebase, un service de Google. Nous ne vendons pas vos données. Nous ne les partageons qu'avec les services cités sur cette page, dans la mesure nécessaire à leur fonctionnement, ou lorsque la loi l'exige.",
          ],
        },
        {
          title: "Durée de conservation et suppression",
          paragraphs: [
            "Nous conservons votre compte et vos morceaux jusqu'à ce que vous les supprimiez. Vous pouvez supprimer un morceau à tout moment, et ses versions antérieures sont supprimées avec lui. La suppression de votre compte dans les paramètres de l'éditeur supprime aussi votre profil, vos morceaux et vos signalements.",
            "Pour toute question ou demande concernant vos données, contactez-nous depuis la page d'aide.",
          ],
        },
      ],
    },
    ja: {
      updatedAt: PRIVACY_UPDATED_AT,
      sections: [
        {
          title: "クラウドサービスへの登録",
          paragraphs: [
            "Google、GitHub、Appleのアカウントで登録すると、名前やメールアドレスなど、そのアカウントの情報を受け取ります。ログインとプロフィールの作成に使います。",
          ],
        },
        {
          title: "保存した曲と公開した曲",
          paragraphs: [
            "クラウドに保存した曲は、signalのサーバーに送られます。曲名と保存した日時も一緒に保存します。公開するまで、開けるのはあなただけです。",
            "前の状態に戻せるように、曲ごとに以前の版も保存します。すでにクラウドにある曲を編集している間は、まだ保存していない変更も約1分ごとに送られ、版として残ります。曲を公開していても、これらの版を開けるのはあなただけです。版が増えると、古いものの一部を削除します。名前を付けた版は残ります。",
            "公開した曲は、説明、タグ、プロフィールの名前と自己紹介とともに、誰でも見たり再生したりできます。また、誰でもエディタやAIアプリで開き、変更を加えた複製を作れます。元の曲は変わりません。公開した曲の再生回数を数えます。",
          ],
        },
        {
          title: "曲の通報",
          paragraphs: [
            "曲を通報すると、確認のために、理由、コメント、あなたのアカウントを保存します。運営にはDiscordで曲、理由、コメントを通知します。あなたの名前は含みません。",
          ],
        },
        {
          title: "ChatGPTやClaudeなどのAIアプリからの利用",
          paragraphs: [
            "AIアプリでsignalを使うと、AIがあなたのために書いた曲(曲名、音符、音色、テンポなど)と、あなたが頼んだ変更が、そのアプリから送られます。会話のほかの部分、名前、メールアドレスは求めません。アカウントも要りません。",
            "受け取ったデータは、曲を表示、再生、変更し、エディタで開くためだけに使います。会話の内容は、AIアプリ側のプライバシーポリシーに従って扱われます。",
            "曲は、あなたの名前やアカウントと結び付けずに保存し、作成から約30日で削除します。曲を変更すると、新しい版をその時点から30日保存します。その間、曲のリンクを知っている人は誰でも開けますが、一覧や検索には出しません。残したい曲は、エディタで開いてアカウントに保存してください。保存した曲は、30日が過ぎても削除されません。",
            "曲を再生するとき、ブラウザやアプリは公開のファイル配信サービスjsDelivrから音源を読み込みます。ファイルの読み込み時に、GoogleとjsDelivrにはIPアドレスが伝わります。signalのサーバーの記録にもIPアドレスが残ることがあります。",
          ],
        },
        {
          title: "アクセス解析とエラーレポート",
          paragraphs: [
            "Google Analyticsを使って、ウェブサイトとエディタの利用状況を把握します。Sentryを使って、エディタで起きたエラーのレポートを収集し、一部のアクセスで読み込みの速さを測ります。",
          ],
        },
        {
          title: "広告",
          paragraphs: [
            "トップページにCarbon Adsの広告を表示します。広告は同社のサーバーから読み込まれます。",
          ],
        },
        {
          title: "データの保存先",
          paragraphs: [
            "アカウント、曲、通報は、GoogleのサービスであるFirebaseに保存します。データを販売することはありません。このページに挙げたサービスが役割を果たすのに必要な場合と、法令で求められた場合にだけ提供します。",
          ],
        },
        {
          title: "保存期間と削除の方法",
          paragraphs: [
            "アカウントと曲は、あなたが削除するまで保存します。曲はいつでも1つずつ削除でき、以前の版も一緒に削除されます。エディタの設定からアカウントを削除すると、プロフィール、曲、通報も削除されます。",
            "データについての質問や依頼は、サポートページからご連絡ください。",
          ],
        },
      ],
    },
  },
  "/terms": {
    en: {
      updatedAt: TERMS_UPDATED_AT,
      sections: [
        {
          title: "1. About these terms",
          paragraphs: [
            "signal is provided by Ryohei Kameyama, an individual developer in Japan, called “we” here. These terms apply to the editor, the community pages, the cloud service, and the use of signal from other apps such as ChatGPT and Claude. By using signal, you agree to them.",
            "The source code of signal is published under its own license, which these terms do not change.",
          ],
        },
        {
          title: "2. Your songs",
          paragraphs: [
            "The rights to your songs stay with you or with their original owners. We store, show and play them only as needed to provide signal. When you publish a song, you allow us to show and play it to anyone, on our pages and in players embedded in other sites, until you unpublish or delete it.",
            "People can open a published song in the editor or in an AI app and make their own changed copy. This does not give them the right to publish or sell the copy. Copies made before you unpublish the song are not deleted with it.",
            "Publish only songs that you have the right to publish.",
          ],
        },
        {
          title: "3. Songs written with AI",
          paragraphs: [
            "When you use signal from an AI app, the AI of that app writes the notes. They can resemble existing music or contain mistakes. Check a song yourself before you publish or sell it. The terms of the AI app also apply.",
          ],
        },
        {
          title: "4. What is not allowed",
          paragraphs: [
            "Do not infringe the rights of others, break the law, publish offensive content or spam, place an excessive load on our servers, or try to access the data of other people.",
            "We may hide songs, limit use or close accounts that do any of this.",
          ],
        },
        {
          title: "5. Changes and interruptions",
          paragraphs: [
            "We may change, pause or end signal or parts of it. Keep a copy of important songs as MIDI files.",
          ],
        },
        {
          title: "6. Liability",
          paragraphs: [
            "signal is provided free of charge and as it is, without any warranty. As far as the law allows, we are not liable for damage caused by using it, unless we caused the damage intentionally or through gross negligence.",
          ],
        },
        {
          title: "7. Changes to these terms",
          paragraphs: [
            "We may change these terms. We publish the new version on this page with its date.",
          ],
        },
        {
          title: "8. Law and contact",
          paragraphs: [
            "These terms are governed by the laws of Japan. If the translations differ, the Japanese version applies.",
            "For questions, contact us through the support page.",
          ],
        },
      ],
    },
    ja: {
      updatedAt: TERMS_UPDATED_AT,
      sections: [
        {
          title: "1. この規約について",
          paragraphs: [
            "signalは個人開発者のRyohei Kameyama(以下「運営者」)が提供します。この規約は、エディタ、コミュニティのページ、クラウドサービス、ChatGPTやClaudeなどほかのアプリからの利用に適用されます。signalを利用すると、この規約に同意したことになります。",
            "signalのソースコードは別のライセンスで公開しており、この規約はそのライセンスを変更しません。",
          ],
        },
        {
          title: "2. あなたの曲",
          paragraphs: [
            "曲の権利は、あなたまたは元の権利者のものです。運営者は、signalの提供に必要な範囲でだけ、曲を保存、表示、再生します。曲を公開すると、非公開にするか削除するまで、signalのページや、ほかのサイトに埋め込まれたプレイヤーで、誰にでも表示、再生することを運営者に許可したことになります。",
            "公開した曲は、誰でもエディタやAIアプリで開き、変更を加えた複製を作れます。ただし、その複製を公開したり販売したりする権利を与えるものではありません。曲を非公開にしても、それまでに作られた複製は一緒に削除されません。",
            "公開する権利のある曲だけを公開してください。",
          ],
        },
        {
          title: "3. AIを使って作った曲",
          paragraphs: [
            "AIアプリからsignalを使う場合、音符を書くのはそのアプリのAIです。既存の曲に似ていたり、間違いが含まれていたりすることがあります。公開や販売の前に、ご自身で確認してください。AIアプリの規約も適用されます。",
          ],
        },
        {
          title: "4. してはいけないこと",
          paragraphs: [
            "他人の権利を侵害すること、法令に反すること、不快な内容やスパムを公開すること、サーバーに過度な負荷をかけること、他人のデータにアクセスしようとすることを禁止します。",
            "これらに当たる場合、曲を非表示にしたり、利用を制限したり、アカウントを停止したりすることがあります。",
          ],
        },
        {
          title: "5. 変更と中断",
          paragraphs: [
            "signalの全部または一部を変更、中断、終了することがあります。大切な曲は、MIDIファイルとして手元に保存してください。",
          ],
        },
        {
          title: "6. 責任の範囲",
          paragraphs: [
            "signalは無料で、現状のまま提供し、いかなる保証もしません。運営者の故意または重大な過失による場合を除き、法令で認められる範囲で、利用によって生じた損害について責任を負いません。",
          ],
        },
        {
          title: "7. 規約の変更",
          paragraphs: [
            "この規約を変更することがあります。変更後の規約は、日付とともにこのページに掲載します。",
          ],
        },
        {
          title: "8. 準拠法と連絡先",
          paragraphs: [
            "この規約には日本法が適用されます。翻訳と内容が異なる場合は、日本語版が優先します。",
            "質問は、サポートページからご連絡ください。",
          ],
        },
      ],
    },
  },
}

/** The text in the language of the page, or in English when there is none */
export const getLegalText = (page: LegalPage, language: Language) => {
  const textLanguage = getPageLanguages(page).includes(language)
    ? language
    : "en"
  const text = texts[page][textLanguage]
  if (text === undefined) {
    throw new Error(`${page} is not written in ${textLanguage}`)
  }
  return { ...text, language: textLanguage }
}
