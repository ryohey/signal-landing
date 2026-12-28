import { TextSection } from "../components/TextSections/TextSections"
import { getPageLanguages, Language } from "./languages"

/** The page of the app in the directory of Claude */
export const CLAUDE_LISTING_URL = "https://claude.ai/directory/signal-midi"

interface AiGuide {
  title: string
  description: string
  sections: TextSection[]
}

/**
 * How to use signal in ChatGPT and Claude. The app is in the repository
 * signal-backend, in functions/src/api/mcp. Change the text when it changes.
 */
const texts: Partial<Record<Language, AiGuide>> = {
  en: {
    title: "signal in ChatGPT and Claude",
    description:
      "Ask for a song in a conversation, play it on a small piano roll, and go on in the editor.",
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "The AI writes the notes, and signal makes a song with several tracks out of them. You can play it in the conversation and ask for changes to an instrument, the tempo or a few bars.",
          "“Open in signal” opens the song in the editor, where you can change every note.",
        ],
      },
      {
        title: "Set it up in Claude",
        steps: [
          "Open the page of signal MIDI Editor in Claude with the button below.",
          "Click “Connect”, and ask for a song in a conversation.",
        ],
        link: { url: CLAUDE_LISTING_URL, text: "Open in Claude" },
        paragraphs: [
          "You can also find it from a conversation: click +, then “Connectors” and “Manage connectors”. Click + beside “Connectors”, and search for “signal MIDI Editor”.",
        ],
      },
      {
        title: "ChatGPT",
        paragraphs: [
          "signal is not in the plugin directory of ChatGPT yet. We are preparing it, and the steps will be here when it is.",
        ],
      },
      {
        title: "Things to ask for",
        prompts: [
          "Write an 8-bar lo-fi loop at 80 BPM with drums, bass and electric piano.",
          "Make the drums in bars 5 to 8 busier and keep everything else.",
          "Change the piano to strings.",
          "Show me my songs in signal.",
          "Undo the last change.",
        ],
      },
      {
        title: "Without an account",
        paragraphs: [
          "You can write, change and play songs without an account. They are deleted after about 30 days, and anyone who has the link can open them until then.",
          "To keep a song, open it in signal and save it to your account.",
        ],
      },
      {
        title: "With your signal account",
        paragraphs: [
          "When you ask for your own songs, ChatGPT or Claude asks you to connect your account. You do this once. It stays connected until you end it, or do not use it for 180 days.",
          "After that, new songs are saved to your account, and your songs are changed in place. The version from before stays in the version history of the song, and you can ask the AI to go back to it. When a published song is changed, everyone sees the change at once.",
          "You can disconnect the app in the editor, under “Connected apps” in the user settings.",
        ],
      },
      {
        title: "What it does not do",
        paragraphs: [
          "It writes notes, not recordings, so it cannot make audio files or vocals. In the editor, you can export a song as an audio file.",
          "It cannot delete or publish your songs. You do that in the editor.",
        ],
      },
      {
        title: "When something does not work",
        paragraphs: [
          "If a song in an old conversation does not play or open, it may be older than 30 days, or you have disconnected the app since. Ask the AI to show or write it again.",
          "If your songs do not show up, disconnect the app in the user settings of the editor and connect it again.",
          "For anything else, contact us through the support page.",
        ],
      },
    ],
  },
  ja: {
    title: "ChatGPTとClaudeで\u200b使うsignal",
    description:
      "会話の中で曲を頼み、小さなピアノロールで聴いて、続きをエディタで編集できます。",
    sections: [
      {
        title: "できること",
        paragraphs: [
          "AIが音符を書き、signalが複数トラックの曲にします。会話の中で再生でき、楽器、テンポ、特定の小節だけの変更も頼めます。",
          "「signalで開く」を押すと、曲がエディタで開き、音符を1つずつ編集できます。",
        ],
      },
      {
        title: "Claudeで使い始める",
        steps: [
          "下のボタンから、Claudeにあるsignal MIDI Editorのページを開きます。",
          "「接続」を押し、会話の中で曲を頼みます。",
        ],
        link: { url: CLAUDE_LISTING_URL, text: "Claudeで開く" },
        paragraphs: [
          "会話からも探せます。+ から「コネクタ」、「コネクタを管理」の順に選び、「コネクタ」の横の + を押して「signal MIDI Editor」を検索します。",
        ],
      },
      {
        title: "ChatGPT",
        paragraphs: [
          "ChatGPTのプラグイン一覧には、まだ載っていません。準備中で、載ったらここに手順を書きます。",
        ],
      },
      {
        title: "頼み方の例",
        prompts: [
          "ドラム、ベース、エレピで、80BPMのローファイを8小節書いて",
          "5〜8小節目のドラムを細かくして、ほかはそのままにして",
          "ピアノをストリングスに変えて",
          "signalにある自分の曲を見せて",
          "さっきの変更を取り消して",
        ],
      },
      {
        title: "アカウントなしで使う",
        paragraphs: [
          "曲を書く、直す、再生するだけなら、アカウントは要りません。曲は約30日で削除されます。それまでは、リンクを知っている人は誰でも開けます。",
          "残したい曲は、signalで開いてアカウントに保存してください。",
        ],
      },
      {
        title: "signalのアカウントとつなぐ",
        paragraphs: [
          "自分の曲を見せるよう頼むと、ChatGPTやClaudeがアカウントの連携を求めます。連携は1回だけで、解除するか、180日間使わないと終わります。",
          "連携すると、新しい曲はアカウントに保存され、自分の曲はそのまま書き換わります。変更前の版は曲の変更履歴に残り、AIに頼めば戻せます。公開中の曲を変更すると、その変更はすぐに誰にでも見えます。",
          "連携は、エディタのユーザー設定の「連携中のアプリ」から解除できます。",
        ],
      },
      {
        title: "できないこと",
        paragraphs: [
          "書くのは音符で、録音ではありません。オーディオファイルや歌声は作れません。オーディオファイルへの書き出しは、エディタでできます。",
          "曲の削除と公開はできません。エディタで行ってください。",
        ],
      },
      {
        title: "うまく動かないとき",
        paragraphs: [
          "前の会話の曲が再生できない、または開けない場合は、30日が過ぎたか、連携を解除したためかもしれません。もう一度表示するか書くよう、AIに頼んでください。",
          "自分の曲が出てこない場合は、エディタのユーザー設定で連携を解除し、つなぎ直してください。",
          "そのほかの質問は、サポートページからご連絡ください。",
        ],
      },
    ],
  },
}

/** The guide in the language of the page, or in English when there is none */
export const getAiGuide = (language: Language) => {
  const textLanguage = getPageLanguages("/ai").includes(language)
    ? language
    : "en"
  const text = texts[textLanguage]
  if (text === undefined) {
    throw new Error(`/ai is not written in ${textLanguage}`)
  }
  return { ...text, language: textLanguage }
}
