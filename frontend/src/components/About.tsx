import { Component } from "@geajs/core";
import "@shoelace-style/shoelace/dist/components/card/card.js";

export default class About extends Component {
  template() {
    return (
      <div>
        <h3 slot="header">Bienvenidos</h3>
        <h4 slot="header">&amp; thanks for visiting...</h4>
        <sl-card>
          <p>
            I love working with data, making useful things, and learning while
            doing.
          </p>
          <span>• • •</span>
          <p>
            This page is no exception! I&apos;m using{" "}
            <code>Shoelace Web Components</code> for the first time.
          </p>
          <p>Stay tuned...</p>
          {/* <p>My background spans a variety of languages and technologies, including:</p>
          <ul class="list-disc pl-5">
            <li>Javascript (Vanilla, React, and a touch of Svelte) for frontend projects</li>
            <li>Python (& a little PHP) for automation, backend development & notebooks</li>
            <li>SQL (MS SQL Server & PostgreSQL) - including geospatial data analysis & aggregations</li>
            <li>The ArcGIS Platform (up to v10.x)</li>
          </ul>
          <p>That said, I've discovered the world of open-source, and I'm thankful & happy to be "here". 🚀</p> */}
        </sl-card>
      </div>
    );
  }
}
