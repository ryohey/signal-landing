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
            "Songs are sent to our servers when you save them to the cloud. We store them together with their names and the times they were saved. Until you publish them, only you and the AI apps that you connect to your account can open them.",
            "We also keep earlier versions of each song, so that you can go back to them. While you edit a song that is already in the cloud, the editor also sends changes that you have not saved yet, about once a minute, and keeps them as versions. Only you and the AI apps that you connect can open these versions, even when the song is published. When there are many, we remove some of the older ones. Versions that you name are kept.",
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
            "If you have not connected an account, these songs are stored without your name or account and deleted about 30 days after they were made. When you change a song, the new version is stored for 30 days of its own. Anyone who has the link to a song can open it during this time, but we do not list it anywhere. To keep a song, open it in the editor and save it to your account. The saved copy is not deleted after 30 days.",
            "To play a song, your browser or app loads the sounds from the public file service jsDelivr. Google and jsDelivr can see your IP address when files are loaded from them, and the logs of our servers can contain it.",
          ],
        },
        {
          title: "Connecting your account to an AI app",
          paragraphs: [
            "You can connect your signal account to ChatGPT or Claude. You sign in on our site and allow the access there. We do not give the app your name, your email address or your sign-in.",
            "A connected app can see all your songs, also private ones, save new songs to your account, change your songs and go back to an earlier version. It cannot delete or publish songs. What the app reads goes to the company that runs it, which handles it under its own privacy policy.",
            "We store which app you connected, when you connected it and when it was last used. We store the keys for the access only in a form that nobody can use to open your songs. When an app changes a song, the version from before stays among the earlier versions of the song, as after a save in the editor.",
            "To play a song from your account in the conversation, the app gets a random address for it. Anyone who has this address can open that version of the song for up to 30 days, also when the song is private. It stops working earlier when you delete the song or disconnect the app.",
            "You can end the access at any time in the user settings of the editor, under “Connected apps”. It also ends when the app has not used it for 180 days.",
          ],
        },
        {
          title: "Analytics and crash reports",
          paragraphs: [
            "We use Google Analytics to understand how our website and the editor are used. It sets cookies and tells Google which pages you open and when, your approximate location, and your browser and device. We do not connect this with your account or your songs. To avoid it, block analytics scripts in your browser or use Google’s browser add-on for opting out.",
            "We use Sentry to collect error reports when the editor fails, and to measure how fast it loads for a small share of visits. The reports contain what went wrong, the address of the page, and your browser and system. We have turned off the collection of account information and cookies.",
            "The player that AI apps show in the conversation has no analytics, no error reports and no ads.",
          ],
        },
        {
          title: "Server logs",
          paragraphs: [
            "When your browser or an AI app uses our service, our servers log the time, the address that was requested, the IP address, and the type of browser or app. We use these logs to find errors and to stop abuse.",
          ],
        },
        {
          title: "Advertising",
          paragraphs: [
            "The front page shows an ad from Carbon Ads, which is loaded from their servers, so they can see your IP address and your browser. We do not give them your account or your songs.",
          ],
        },
        {
          title: "Where data is stored",
          paragraphs: [
            "Accounts, songs, reports, connections to apps and server logs are stored with Firebase and Google Cloud, services of Google. Our pages are delivered by Cloudflare and Vercel, their fonts by Google, and the sounds by jsDelivr or unpkg. These services see your IP address when your browser loads something from them.",
            "We do not sell your data. We share it only with the services named on this page, as far as they need it to do their part, or when the law requires it.",
          ],
        },
        {
          title: "How long we keep data, and how to delete it",
          paragraphs: [
            "We keep your account and your songs until you delete them. You can delete single songs at any time, and their earlier versions are deleted with them. Deleting your account in the settings of the editor also deletes your profile, your songs, your reports and your connections to apps.",
            "Some data is deleted without your doing anything: songs made in an AI app without an account about 30 days after they were made, the addresses that play your songs in an AI app after 30 days at most, and connections to AI apps when they have not been used for 180 days.",
            "We delete reports about a song once we have decided what to do about it. The notices on Discord, which do not name you, stay until we remove them.",
            "Server logs are deleted after 30 days, and the data in Sentry after 90 days at most. Google Analytics deletes the data about single visits after 14 months at most, and only totals remain.",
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
            "Les morceaux sont envoyés à nos serveurs lorsque vous les enregistrez dans le cloud. Nous les conservons avec leur nom et la date d'enregistrement. Tant que vous ne les publiez pas, seuls vous et les applications d'IA que vous connectez à votre compte pouvez les ouvrir.",
            "Nous conservons aussi des versions antérieures de chaque morceau, pour que vous puissiez y revenir. Lorsque vous modifiez un morceau déjà présent dans le cloud, l'éditeur envoie aussi, environ une fois par minute, les modifications que vous n'avez pas encore enregistrées, et les conserve comme versions. Seuls vous et les applications d'IA que vous connectez pouvez ouvrir ces versions, même si le morceau est publié. Lorsqu'elles sont nombreuses, nous supprimons une partie des plus anciennes. Les versions que vous nommez sont conservées.",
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
            "Si vous n'avez pas connecté de compte, ces morceaux sont conservés sans votre nom ni votre compte, et supprimés environ 30 jours après leur création. Lorsque vous modifiez un morceau, la nouvelle version est conservée pendant 30 jours à son tour. Toute personne qui a le lien d'un morceau peut l'ouvrir pendant cette période, mais il n'apparaît dans aucune liste. Pour garder un morceau, ouvrez-le dans l'éditeur et enregistrez-le dans votre compte. La copie enregistrée n'est pas supprimée au bout de 30 jours.",
            "Pour jouer un morceau, votre navigateur ou votre application charge les sons depuis le service public de fichiers jsDelivr. Google et jsDelivr peuvent voir votre adresse IP lorsque des fichiers sont chargés depuis leurs serveurs, et les journaux de nos serveurs peuvent la contenir.",
          ],
        },
        {
          title: "Connexion de votre compte à une application d'IA",
          paragraphs: [
            "Vous pouvez connecter votre compte signal à ChatGPT ou à Claude. Vous vous connectez sur notre site et y autorisez l'accès. Nous ne donnons à l'application ni votre nom, ni votre adresse e-mail, ni vos identifiants de connexion.",
            "Une application connectée peut voir tous vos morceaux, y compris les morceaux privés, enregistrer de nouveaux morceaux dans votre compte, modifier vos morceaux et revenir à une version précédente. Elle ne peut ni supprimer ni publier de morceaux. Ce que l'application lit est transmis à l'entreprise qui l'exploite, qui le traite selon sa propre politique de confidentialité.",
            "Nous conservons l'application que vous avez connectée, la date de connexion et la date de dernière utilisation. Nous ne conservons les clés d'accès que sous une forme qui ne permet à personne d'ouvrir vos morceaux. Lorsqu'une application modifie un morceau, la version précédente reste parmi les versions antérieures du morceau, comme après un enregistrement dans l'éditeur.",
            "Pour jouer un morceau de votre compte dans la conversation, l'application reçoit une adresse aléatoire. Toute personne qui a cette adresse peut ouvrir cette version du morceau pendant 30 jours au plus, même si le morceau est privé. Elle cesse de fonctionner plus tôt si vous supprimez le morceau ou déconnectez l'application.",
            "Vous pouvez retirer l'accès à tout moment dans les paramètres utilisateur de l'éditeur, sous « Applications connectées ». Il prend aussi fin lorsque l'application ne l'a pas utilisé pendant 180 jours.",
          ],
        },
        {
          title: "Statistiques et rapports d'erreur",
          paragraphs: [
            "Nous utilisons Google Analytics pour comprendre comment notre site et l'éditeur sont utilisés. Il dépose des cookies et indique à Google les pages que vous ouvrez et à quel moment, votre position approximative, votre navigateur et votre appareil. Nous ne relions pas ces données à votre compte ni à vos morceaux. Pour l'éviter, bloquez les scripts de mesure d'audience dans votre navigateur ou utilisez le module complémentaire de désactivation de Google.",
            "Nous utilisons Sentry pour recueillir des rapports lorsque l'éditeur rencontre une erreur, et pour mesurer son temps de chargement sur une petite partie des visites. Les rapports contiennent l'erreur, l'adresse de la page, votre navigateur et votre système. Nous avons désactivé la collecte des informations de compte et des cookies.",
            "Le lecteur que les applications d'IA affichent dans la conversation ne contient ni mesure d'audience, ni rapports d'erreur, ni publicité.",
          ],
        },
        {
          title: "Journaux des serveurs",
          paragraphs: [
            "Lorsque votre navigateur ou une application d'IA utilise notre service, nos serveurs enregistrent l'heure, l'adresse demandée, l'adresse IP et le type de navigateur ou d'application. Nous utilisons ces journaux pour trouver les erreurs et empêcher les abus.",
          ],
        },
        {
          title: "Publicité",
          paragraphs: [
            "La page d'accueil affiche une publicité de Carbon Ads, chargée depuis leurs serveurs, qui peuvent donc voir votre adresse IP et votre navigateur. Nous ne leur transmettons ni votre compte ni vos morceaux.",
          ],
        },
        {
          title: "Lieu de conservation des données",
          paragraphs: [
            "Les comptes, les morceaux, les signalements, les connexions aux applications et les journaux des serveurs sont conservés avec Firebase et Google Cloud, des services de Google. Nos pages sont distribuées par Cloudflare et Vercel, leurs polices par Google, et les sons par jsDelivr ou unpkg. Ces services voient votre adresse IP lorsque votre navigateur charge un élément depuis leurs serveurs.",
            "Nous ne vendons pas vos données. Nous ne les partageons qu'avec les services cités sur cette page, dans la mesure nécessaire à leur fonctionnement, ou lorsque la loi l'exige.",
          ],
        },
        {
          title: "Durée de conservation et suppression",
          paragraphs: [
            "Nous conservons votre compte et vos morceaux jusqu'à ce que vous les supprimiez. Vous pouvez supprimer un morceau à tout moment, et ses versions antérieures sont supprimées avec lui. La suppression de votre compte dans les paramètres de l'éditeur supprime aussi votre profil, vos morceaux, vos signalements et vos connexions aux applications.",
            "Certaines données sont supprimées sans action de votre part : les morceaux créés dans une application d'IA sans compte environ 30 jours après leur création, les adresses qui servent à jouer vos morceaux dans une application d'IA au bout de 30 jours au plus, et les connexions aux applications d'IA qui n'ont pas été utilisées pendant 180 jours.",
            "Nous supprimons les signalements d'un morceau une fois que nous avons pris une décision. Les avis sur Discord, qui ne vous nomment pas, y restent jusqu'à ce que nous les retirions.",
            "Les journaux des serveurs sont supprimés après 30 jours, et les données dans Sentry après 90 jours au plus. Google Analytics supprime les données relatives à chaque visite après 14 mois au plus, et seuls les totaux subsistent.",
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
            "クラウドに保存した曲は、signalのサーバーに送られます。曲名と保存した日時も一緒に保存します。公開するまで、開けるのはあなたと、あなたがアカウントに連携したAIアプリだけです。",
            "前の状態に戻せるように、曲ごとに以前の版も保存します。すでにクラウドにある曲を編集している間は、まだ保存していない変更も約1分ごとに送られ、版として残ります。曲を公開していても、これらの版を開けるのは、あなたと、あなたが連携したAIアプリだけです。版が増えると、古いものの一部を削除します。名前を付けた版は残ります。",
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
            "アカウントを連携していない場合、曲は、あなたの名前やアカウントと結び付けずに保存し、作成から約30日で削除します。曲を変更すると、新しい版をその時点から30日保存します。その間、曲のリンクを知っている人は誰でも開けますが、一覧や検索には出しません。残したい曲は、エディタで開いてアカウントに保存してください。保存した曲は、30日が過ぎても削除されません。",
            "曲を再生するとき、ブラウザやアプリは公開のファイル配信サービスjsDelivrから音源を読み込みます。ファイルの読み込み時に、GoogleとjsDelivrにはIPアドレスが伝わります。signalのサーバーの記録にもIPアドレスが残ることがあります。",
          ],
        },
        {
          title: "アカウントとAIアプリの連携",
          paragraphs: [
            "signalのアカウントを、ChatGPTやClaudeと連携できます。signalのサイトでログインし、そこで利用を許可します。名前、メールアドレス、ログインの情報をアプリに渡すことはありません。",
            "連携したアプリは、非公開の曲を含むすべての曲を見ること、新しい曲をアカウントに保存すること、曲を変更すること、前の版に戻すことができます。曲の削除と公開はできません。アプリが読んだ内容は、アプリを運営する会社に送られ、その会社のプライバシーポリシーに従って扱われます。",
            "連携したアプリ、連携した日時、最後に使われた日時を保存します。アクセス用の鍵は、そのままでは誰も使えない形に変換して保存します。アプリが曲を変更すると、エディタで保存したときと同じように、変更前の版が以前の版として残ります。",
            "アカウントの曲を会話の中で再生するために、推測できないアドレスをアプリに渡します。このアドレスを知っている人は、非公開の曲でも、その版を最長30日間開けます。曲を削除するか、アプリとの連携を解除すると、その時点で開けなくなります。",
            "連携は、エディタのユーザー設定の「連携中のアプリ」からいつでも解除できます。アプリが180日間使わなかった場合も終わります。",
          ],
        },
        {
          title: "アクセス解析とエラーレポート",
          paragraphs: [
            "Google Analyticsを使って、ウェブサイトとエディタの利用状況を把握します。Google AnalyticsはCookieを使い、開いたページと日時、おおよその地域、ブラウザと端末の種類をGoogleに送ります。これをあなたのアカウントや曲と結び付けることはありません。送りたくない場合は、ブラウザで解析用のスクリプトをブロックするか、Googleが提供するオプトアウト用のアドオンを使ってください。",
            "Sentryを使って、エディタで起きたエラーのレポートを収集し、一部のアクセスで読み込みの速さを測ります。レポートには、エラーの内容、ページのアドレス、ブラウザとOSの種類が含まれます。アカウントの情報とCookieは集めない設定にしています。",
            "AIアプリの会話の中に出るプレイヤーでは、アクセス解析、エラーレポート、広告を使っていません。",
          ],
        },
        {
          title: "サーバーの記録",
          paragraphs: [
            "ブラウザやAIアプリがsignalを利用すると、日時、アクセスしたアドレス、IPアドレス、ブラウザやアプリの種類がサーバーに記録されます。この記録は、エラーの調査と不正利用の防止に使います。",
          ],
        },
        {
          title: "広告",
          paragraphs: [
            "トップページにCarbon Adsの広告を表示します。広告は同社のサーバーから読み込まれるため、IPアドレスとブラウザの種類が同社に伝わります。あなたのアカウントや曲の情報を渡すことはありません。",
          ],
        },
        {
          title: "データの保存先",
          paragraphs: [
            "アカウント、曲、通報、アプリとの連携、サーバーの記録は、GoogleのサービスであるFirebaseとGoogle Cloudに保存します。ページはCloudflareとVercel、フォントはGoogle、音源はjsDelivrまたはunpkgから配信されます。ブラウザがこれらのサービスから読み込むとき、IPアドレスが伝わります。",
            "データを販売することはありません。このページに挙げたサービスが役割を果たすのに必要な場合と、法令で求められた場合にだけ提供します。",
          ],
        },
        {
          title: "保存期間と削除の方法",
          paragraphs: [
            "アカウントと曲は、あなたが削除するまで保存します。曲はいつでも1つずつ削除でき、以前の版も一緒に削除されます。エディタの設定からアカウントを削除すると、プロフィール、曲、通報、アプリとの連携も削除されます。",
            "次のデータは、操作しなくても削除されます。アカウントなしでAIアプリから作った曲は作成から約30日後、AIアプリで曲を再生するためのアドレスは最長30日後、AIアプリとの連携は180日間使われなかったときです。",
            "曲の通報は、対応を決めた時点で削除します。Discordへの通知にはあなたの名前を含みませんが、運営が消すまで残ります。",
            "サーバーの記録は30日後、Sentryのデータは最長90日後に削除されます。Google Analyticsの訪問ごとのデータは最長14か月後に削除され、その後は集計した数字だけが残ります。",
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
            "When you connect your account to an AI app, the app acts for you. It can save new songs and change your songs, and we do not ask you about each change. When it changes a published song, everyone sees the change at once. The version from before stays among the earlier versions of the song, so you can go back to it. When there are many versions, older ones are removed. You can end the connection in the editor at any time.",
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
            "アカウントをAIアプリと連携すると、アプリはあなたに代わって操作します。新しい曲の保存や曲の変更を、signalが1回ごとに確認することはありません。公開中の曲を変更すると、その変更はすぐに誰にでも見えます。変更前の版は以前の版として残り、元に戻せます。版が増えると、古いものから削除されます。連携は、エディタからいつでも解除できます。",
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
