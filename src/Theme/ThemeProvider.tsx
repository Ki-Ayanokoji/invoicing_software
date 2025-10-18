import { MantineProvider, type MantineThemeOverride } from "@mantine/core";
import "@mantine/core/styles.css";
import type { PropsWithChildren } from "react";

// Palette supplied by user:
// background: #F1FCF0
// primary:    #095E02
// accent:     #819E00
// white:      #FFFFFF

const theme: MantineThemeOverride = {
  primaryColor: "brand",
  primaryShade: 9,
  defaultRadius: "sm",
  headings: { fontWeight: "600" },
  colors: {
    // brand shades: light -> dark (end color is the requested primary)
    brand: [
      "#F1FCF0",
      "#E6F9E6",
      "#CCF3CC",
      "#B3EDB3",
      "#99E899",
      "#80E480",
      "#66DF66",
      "#4CD94C",
      "#33D533",
      "#095E02",
    ],
  },
};

type Props = PropsWithChildren;

const ThemeProvider = (props: Props) => {
  return (
    <MantineProvider theme={theme}>
      {props.children}
    </MantineProvider>
  );
};

export default ThemeProvider;
