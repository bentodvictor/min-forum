import { WatchedList } from "@/core/entities/watched-list";
import type { TopicAttachment } from "./topic-attachment";

export class TopicAttachmentList extends WatchedList<TopicAttachment> {
  compareItems(a: TopicAttachment, b: TopicAttachment): boolean {
    return a.attachmentId.equals(b.attachmentId);
  }
}
