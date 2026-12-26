import React from "react";
import getTitle from "./getTitle";
import { useSocketContext } from "../SocketContext";

const Header: React.FC = () => {
  const { lobbyID, setAlertMessage } = useSocketContext();
  const [copiedLobby, setCopiedLobby] = React.useState<string>();
  const shareSupported = typeof navigator.share === "function";

  const onShareClick = async () => {
    if (!lobbyID) return;
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({ lobby: lobbyID }).toString();
    url.hash = "";
    try {
      if (shareSupported) {
        await navigator.share({ title: `Secret Hitler Lobby ${lobbyID}`, text: url.href });
      } else {
        await navigator.clipboard.writeText(url.href);
        setCopiedLobby(lobbyID);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setAlertMessage(`Couldn't share the invite. Lobby link: ${url.href}`);
    }
  };

  return (
    <div className="site-header">
      <div className="site-title">
        <h1>{getTitle()}</h1>
      </div>
      {lobbyID && (
        <div
          className="lobby-title"
          onMouseLeave={() => setCopiedLobby(undefined)}
        >
          <h3 className="lobby-id">
            Lobby: {lobbyID}
            <span className="tooltip" onClick={onShareClick}>
              {shareSupported ? "Invite" : copiedLobby === lobbyID ? "Copied!" : "Copy URL"}
            </span>
          </h3>
        </div>
      )}
    </div>
  );
}

export default Header;