import { Component } from "@geajs/core";
import { RouterView } from "@geajs/core/router";
import "@shoelace-style/shoelace/dist/components/button/button.js";
import "@shoelace-style/shoelace/dist/components/icon/icon.js";
import { router } from "./router";
import "./App.css";

export default class App extends Component {
  template() {
    return (
      <div class="app-container">
        <nav class="nav">
          <sl-button
            variant="default"
            size="large"
            circle
            click={() => router.push("/")}
          >
            <sl-icon name="house-door-fill" />
          </sl-button>
          <sl-button
            variant="default"
            size="large"
            circle
            click={() => router.push("/about")}
          >
            <sl-icon name="info-circle-fill" />
          </sl-button>
          <sl-button
            variant="default"
            size="large"
            circle
            click={() => router.push("/blog")}
          >
            <sl-icon name="file-text" />
          </sl-button>
          <sl-button
            variant="default"
            size="large"
            circle
            href="https://linkedin.com/in/elpaz"
            target="_blank"
          >
            <sl-icon name="linkedin" />
          </sl-button>
          <sl-button
            variant="default"
            size="large"
            circle
            href="https://github.com/emmalu"
            target="_blank"
          >
            <sl-icon name="github" />
          </sl-button>
        </nav>
        <RouterView router={router} />
      </div>
    );
  }
}
