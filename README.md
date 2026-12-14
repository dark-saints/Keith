<h1 align="center">𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ</h1>

<div style="text-align: center;">
  <img src="https://i.ibb.co/PsZnb9NH/0d81ac6b1fb1.jpg" alt="CODE BREAKER" border="0" />
  <hr style="margin-top: 20px; margin-bottom: 20px;"/>
</div>

<table align="center" cellpadding="10" border="1">
  <tr>
    <td align="center">
      <b>DEVELOPER</b><br>
      Bot by Developer 254794648028
      <br><br>
      <a href="https://wa.me/254794648028">
        <img src="https://img.shields.io/badge/Contact-Developer-green" alt="Developer" width="150">
      </a>
    </td>
    <td align="center">
      <b>SESSION</b><br>
      Link your session ID to start using the bot.
      <br><br>
      <a href="https://wa.me/254794648028?text=Hi%20I%20need%20session%20for%20CODE%20BREAKER">
        <img src="https://img.shields.io/badge/Get%20Session%20Code-white" alt="Get Session" width="300">
      </a>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>OWNER</b><br>
      Owner sets his own number in set.env
      <br><br>
      <img src="https://img.shields.io/badge/Owner-Settings-blue" alt="Owner" width="200">
    </td>
    <td align="center">
      <b>DEPLOY</b><br>
      Deploy the bot to your server.
      <br><br>
      <img src="https://img.shields.io/badge/Deploy-Yourself-purple" alt="Deploy" width="200">
    </td>
  </tr>
</table>

---

## 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ Architecture & Data Flow

```mermaid
flowchart TD
    A["WhatsApp WebSocket\nMessaging connection layer"] --> B["Session loader\nSession code\nDatabase lookup"]
    B --> C["Baileys event bus"]

    C --> C1["messages.upsert"]
    C --> C2["connection.update"]
    C --> C3["call"]
    C --> C4["group events"]
    C --> C5["lid-mapping.update"]

    C1 --> D["Message normalizer\ntext, captions, media type\nchat JID and sender"]
    D --> E["Identity resolver\nphone JID, LID, alternate JID\nusername, quoted user, mentions"]
    E --> F["Context builder\nDM/group, group metadata\nadmins, superusers, bot admin"]

    F --> G{"Guards and routing"}

    G -->|Blocked or warned| H["Moderation\ndelete, warn, kick, notify"]
    G -->|Command| I["Prefix and argument parser"]
    G -->|Normal message| J["Automatic feature handlers"]
    G -->|Chatbot trigger| K["Text-only Code Breaker chatbot"]

    I --> L["CommandsHandler.js\nCmds/*.js plugin dispatcher"]
    L --> M["Command execution\nowner, sudo, admin, group checks"]

    J --> N["Auto features\nread, presence, react, greet\nautobio, status, active users"]

    K --> O["Chatbot history\nconversation context"]
    O --> P["External API\ntext response service"]
    P --> Q["Text response\noptional safe group mention\nsave conversation"]

    M --> R["Feature databases\nsettings and conversation data"]
    N --> R
    Q --> R
    M --> S["External APIs and media tools\ndownloads, stickers\naudio, video, image utilities"]

    H --> T["Outgoing message builder"]
    M --> T
    N --> T
    Q --> T
    C2 --> T
    C3 --> T
    C4 --> T

    T --> U["Encrypted message delivery\nreplies, presence, reactions\nand group actions"]
    U --> A
