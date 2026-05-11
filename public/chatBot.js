//  this is my code niche wala :)
(function () {
  const api_Url = "http://localhost:3000/api/chat";
  const scriptTag = document.currentScript;
  const ownerId = scriptTag.getAttribute("data-owner-id");

  if (!ownerId) {
    console.log("owner id not found");
    return;
  }

  const button = document.createElement("div");
  button.innerHTML = "💬";
  {
    button.style.position = "fixed";
    button.style.bottom = "24px";
    button.style.right = "24px";
    button.style.width = "56px";
    button.style.height = "56px";
    button.style.borderRadius = "50%";
    button.style.background = "#000";
    button.style.color = "#fff";
    button.style.display = "flex";
    button.style.alignItems = "center";
    button.style.justifyContent = "center";
    button.style.cursor = "pointer";
    button.style.fontSize = "22px";
    button.style.boxShadow = "0 15px 40px rgba(0,0,0,0.35)";
    button.style.zIndex = "999999";

    document.body.appendChild(button);
  }

  const box = document.createElement("div");
  {
    box.style.position = "fixed";
    box.style.bottom = "90px";
    box.style.right = "24px";
    box.style.width = "320px";
    box.style.height = "420px";
    box.style.borderRadius = "14px";
    box.style.background = "#fff";

    box.style.display = "none";
    box.style.flexDirection = "column";
    box.style.overflow = "hidden";

    box.style.fontFamily = "inter, system-ui, sans-serif";
    box.style.boxShadow = "0 25px 60px rgba(0,0,0,0.25)";
    box.style.zIndex = "999999";

    box.innerHTML = `
  <div style="background:#000; padding:12px 14px; color:#fff; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
    <span>Customer Support</span>
    <span id="chat-close" style="cursor:pointer; font-size:16px;">❌</span>
  </div>

  <div id= "chat-message" style=" flex: 1; overflow-y: auto; flex-direction: column;  background:#f9fafb; padding:12px; display:flex;">
  </div> 
  <div style ="display: flex; border-top: 1px solid #e5e7eb; padding: 8px; gap: 6px; ">
  <input id="chat-input" type = "text" style ="flex: 1; border: 1px solid #d1d5db; border-radius: 8px; padding: 8px 10px; font-size: 13px; outline: none; " placeholder ="type a message"/>
  <button id ="chat-send" style="padding: 8px 12px; border:none; background: #000; color: #fff; border-radius: 8px; font-size: 13px; cursor: pointer; ">send</button>
  </div>
`;

    document.body.appendChild(box);

    button.onclick = () => {
      box.style.display = box.style.display === "none" ? "flex" : "none";
    };

    document.querySelector("#chat-close").onclick = () => {
      box.style.display = "none";
    };

    const input = document.querySelector("#chat-input");
    const messageArea = document.querySelector("#chat-message");
    const sendBtn = document.querySelector("#chat-send");

    function addMessage(text, from) {
      const bubble = document.createElement("div");
      // bubble.innerHTML = text;
      bubble.textContent = text;
      bubble.style.maxWidth = "78%";
      bubble.style.padding = "8px 12px";
      bubble.style.borderRadius = "14px";
      bubble.style.fontSize = "13px";
      bubble.style.lineHeight = "1.4";
      bubble.style.marginBottom = "8px";
      bubble.style.alignSelf = from === "user" ? "flex-end" : "flex-start";
      bubble.style.background = from === "user" ? "#000" : "#e5e7eb";
      bubble.style.color = from === "user" ? "#fff" : "#111";

      bubble.style.borderTopRightRadius = from === "user" ? "4px" : "14px";

      bubble.style.borderTopLeftRadius = from === "user" ? "14px" : "4px";

      messageArea.appendChild(bubble);
      messageArea.scrollTop = messageArea.scrollHeight;
    }

    sendBtn.onclick = async () => {
      const text = input.value.trim();
      if (!text) {
        return;
      }
      addMessage(text, "user");
      input.value = "";

      const typing = document.createElement("div");
      typing.innerHTML = "typing...";
      Object.assign(typing.style, {
        fontSize: "12px",
        color: "#6b7280",
        marginBottom: "8px",
        alignSelf: "flex-start",
      });

      messageArea.appendChild(typing);
      messageArea.scrollTop = messageArea.scrollHeight;

      try {
        const response = await fetch(api_Url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ownerId, message: text }),
        });

        const data = await response.json();
        messageArea.removeChild(typing);
        addMessage(data || "Something went wrong", "ai");
      } catch (error) {
        console.error(error);
        messageArea.removeChild(typing);
        addMessage("Something went wrong", "ai");
      }
    };
  }
})();
