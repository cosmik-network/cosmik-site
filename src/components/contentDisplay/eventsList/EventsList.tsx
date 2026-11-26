import { Anchor } from "@mantine/core";
import Events from "@/app/content/home/events.mdx";

export default function EventsList() {
  return (
    <Events
      components={{
        a: ({ children, href }) => (
          <Anchor href={href} fw={500} target="_blank" rel="noopener noreferrer">
            {children}
          </Anchor>
        ),
      }}
    />
  );
}
