import { BentoBlock } from "@/components/case-study/blocks/BentoBlock";
import { ChapterBlock } from "@/components/case-study/blocks/ChapterBlock";
import { GalleryBlock } from "@/components/case-study/blocks/GalleryBlock";
import { MediaBlock } from "@/components/case-study/blocks/MediaBlock";
import { MediaPairBlock } from "@/components/case-study/blocks/MediaPairBlock";
import { PaletteBlock } from "@/components/case-study/blocks/PaletteBlock";
import { FeatureBlock } from "@/components/case-study/blocks/FeatureBlock";
import { QuoteBlock } from "@/components/case-study/blocks/QuoteBlock";
import { ScreensBlock } from "@/components/case-study/blocks/ScreensBlock";
import { StageBlock } from "@/components/case-study/blocks/StageBlock";
import { StatementBlock } from "@/components/case-study/blocks/StatementBlock";
import { TextBlock } from "@/components/case-study/blocks/TextBlock";
import { VideoBlock } from "@/components/case-study/blocks/VideoBlock";
import type { CaseStudyBlock } from "@/types/content";

/**
 * Renders a case study's editorial sequence.
 *
 * One `switch` over the block union is the whole dispatch: adding a block
 * type is a new component plus one case here, never a conditional inside a
 * page. This is the piece that lets a CMS drive arbitrary compositions —
 * the page knows nothing about what blocks exist or in what order.
 */
export function BlockRenderer({
  blocks,
  flush = false,
  tight = false,
}: {
  blocks: CaseStudyBlock[];
  flush?: boolean;
  tight?: boolean;
}) {
  const gap = flush ? "" : tight ? "gap-[var(--space-section-sm)]" : "gap-[var(--space-block)]";
  return (
    <div className={`flex flex-col ${gap}`}>
      {blocks.map((block, i) => {
        const key = `${block.type}-${i}`;
        switch (block.type) {
          case "bento":
            return <BentoBlock key={key} {...block} />;
          case "chapter":
            return <ChapterBlock key={key} {...block} />;
          case "feature":
            return <FeatureBlock key={key} {...block} />;
          case "gallery":
            return <GalleryBlock key={key} {...block} />;
          case "media":
            return <MediaBlock key={key} {...block} />;
          case "mediaPair":
            return <MediaPairBlock key={key} {...block} />;
          case "palette":
            return <PaletteBlock key={key} {...block} />;
          case "quote":
            return <QuoteBlock key={key} {...block} />;
          case "screens":
            return <ScreensBlock key={key} {...block} />;
          case "stage":
            return <StageBlock key={key} {...block} />;
          case "statement":
            return <StatementBlock key={key} {...block} />;
          case "text":
            return <TextBlock key={key} {...block} />;
          case "video":
            return <VideoBlock key={key} {...block} />;
          default: {
            // Exhaustiveness guard: a new block type fails the build here
            // rather than silently rendering nothing.
            const _never: never = block;
            return _never;
          }
        }
      })}
    </div>
  );
}
