import React, { FC, useEffect, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { vscodeLight } from "@uiw/codemirror-theme-vscode";
import { javascript } from "@codemirror/lang-javascript";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { postCheatingType } from "@/services/interview";
import { AssessmentDetailsData, InterviewDetailsData } from "@/services/interface";

interface EditorProps {
  code: any;
  setCode: React.Dispatch<React.SetStateAction<string>>;
  token: string | undefined;
  interviewDetails?: InterviewDetailsData | null;
  assessmentDetails?: AssessmentDetailsData | null;
}

const grayBgTheme = EditorView.theme({
  "&": {
    backgroundColor: "#FAFBFB", 
  },
  ".cm-scroller": {
    backgroundColor: "#FAFBFB",
  },
});

const Editor: FC<EditorProps> = ({ code, setCode, token, interviewDetails, assessmentDetails }) => {
  const [externalCopyPasteEvents, setExternalCopyPasteEvents] = useState<Array<{
    type: 'external' | 'internal';
    content: string;
    timestamp: Date;
  }>>([]);

  const [editorCopyHistory, setEditorCopyHistory] = useState<Array<{
    content: string;
    timestamp: number;
  }>>([]);

  const onChange = (value: string) => {
    setCode(value);
  };

  async function updateCheating() {
    if (token && (interviewDetails?.interview_settings.copy_paste_tracking || assessmentDetails?.assessment_settings.copy_paste_tracking))
      try {
        await postCheatingType(token, "COPY_PASTE");
      } catch (error) {
        console.error("error updating copy paste cheating");
      }
  }

  const isEditorCopy = (content: string) => {
    return editorCopyHistory.some(copy => copy.content === content);
  };

  const copyDetection = EditorView.domEventHandlers({
    copy: (event, view) => {
      const selection = view.state.selection.main;
      const selectedText = view.state.doc.sliceString(selection.from, selection.to);
      if (selectedText.trim()) {
        setEditorCopyHistory(prev => {
          const newHistory = [...prev, {
            content: selectedText,
            timestamp: Date.now()
          }];
          const now = Date.now();
          return newHistory
            .filter(copy => (now - copy.timestamp) < 300000) 
            .slice(-50);
        });
        // console.log("Copy detected from editor:", selectedText.substring(0, 50));
      }
      return false;
    },
    cut: (event, view) => {
      const selection = view.state.selection.main;
      const selectedText = view.state.doc.sliceString(selection.from, selection.to);
      if (selectedText.trim()) {
        setEditorCopyHistory(prev => {
          const newHistory = [...prev, {
            content: selectedText,
            timestamp: Date.now()
          }];
          const now = Date.now();
          return newHistory
            .filter(copy => (now - copy.timestamp) < 300000) 
            .slice(-50);
        });
        // console.log("Cut detected from editor:", selectedText.substring(0, 50));
      }
      return false;
    }
  });

  const pasteDetection = EditorView.domEventHandlers({
    paste: (event, view) => {
      const pastedContent = event.clipboardData?.getData('text/plain') || '';
      
      if (!pastedContent.trim()) return false;
      
      const isInternalPaste = isEditorCopy(pastedContent);
      
      if (isInternalPaste) {
        setExternalCopyPasteEvents(prev => [...prev, {
          type: 'internal',
          content: pastedContent,
          timestamp: new Date()
        }]);
        
        // console.log("Internal paste detected:", pastedContent.substring(0, 50));
      } else {
        // This is an external paste - track it and update cheating
        setExternalCopyPasteEvents(prev => [...prev, {
          type: 'external',
          content: pastedContent,
          timestamp: new Date()
        }]);
        
        // console.log("External paste detected:", pastedContent.substring(0, 50));
        updateCheating();
      }
      
      return false;
    }
  });

  // useEffect(() => {
  //   if (externalCopyPasteEvents.length > 0) {
  //     console.log("Copy-paste events:", externalCopyPasteEvents);
  //   }
  // }, [externalCopyPasteEvents]);

  return (
    <div className="w-full overflow-auto h-screen flex flex-col px-4">
      <div className="w-full flex-1 overflow-auto">
        <CodeMirror
          value={code}
          theme={vscodeLight}
          onChange={onChange}
          extensions={[
            javascript(), 
            keymap.of(defaultKeymap), 
            grayBgTheme, 
            pasteDetection,
            copyDetection
          ]}
          style={{ fontSize: 16 }}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLineGutter: true,
            highlightActiveLine: true,
          }}
        />
      </div>

    </div>
  );
};

export default Editor;