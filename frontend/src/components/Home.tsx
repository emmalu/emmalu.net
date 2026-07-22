import { Component } from "@geajs/core";
import "@shoelace-style/shoelace/dist/components/card/card.js";
import logoUrl from "../assets/logo.svg";

export default class Home extends Component {
  template() {
    return (
      <div class="page-content">
        <h1>
          <code>emmalu</code>
        </h1>
        <img src={logoUrl} alt="EP Logo" class="logo" />
        <sl-card>
          <h3>
            <code>GIS Professional • Software Developer • Tech Enthusiast</code>
          </h3>
        </sl-card>
      </div>
    );
  }
}
