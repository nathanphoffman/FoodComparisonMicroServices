"use client";

import { HELP_TOPICS, type HelpTopicKey } from "./helpTopics";
import { Modal } from "./Modal";

/** The "more info" window for one slider, looked up by topic name. */
export function HelpModal({ topic, onClose }: { topic: HelpTopicKey; onClose: () => void }) {
  const { title, body } = HELP_TOPICS[topic];

  return (
    <Modal title={title} onClose={onClose}>
      {body}
    </Modal>
  );
}
