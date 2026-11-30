import { joinClassNames } from "../../utils/joinClassNames.js";
import {
  NavigationChromeHeroSection,
  NavigationChromeMetricsSection,
  NavigationChromePanelsSection,
  NavigationChromeRail,
  NavigationChromeSubbar,
  NavigationChromeTopbar,
} from "./NavigationChromeParts.js";
import { navigationChromeScenes } from "./navigationChromeScenes.js";
import type { NavigationChromeScenario } from "./navigationChromeTypes.js";

export interface NavigationChromeSceneProps {
  scenario: NavigationChromeScenario;
}

export function NavigationChromeScene({ scenario }: NavigationChromeSceneProps) {
  const scene = navigationChromeScenes[scenario];
  const hasRail = scene.railPanels.length > 0;

  return (
    <div
      className={joinClassNames(
        "signal-ui-navigation-chrome",
        `signal-ui-navigation-chrome--${scene.chromeTone}`,
        !hasRail && "signal-ui-navigation-chrome--header-focus",
      )}
    >
      <div className="signal-ui-navigation-chrome__frame">
        <NavigationChromeTopbar scene={scene} />
        <NavigationChromeSubbar scene={scene} />

        <div className="signal-ui-navigation-chrome__body">
          {hasRail ? <NavigationChromeRail panels={scene.railPanels} /> : null}

          <main className="signal-ui-navigation-chrome__main">
            <NavigationChromeHeroSection scene={scene} />
            <NavigationChromeMetricsSection metrics={scene.metrics} />
            <NavigationChromePanelsSection panels={scene.panels} />
          </main>
        </div>
      </div>
    </div>
  );
}
