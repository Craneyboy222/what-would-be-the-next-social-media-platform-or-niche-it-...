import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const contentState = editorState.getCurrentContent();
    console.log('Content:', JSON.stringify(convertToRaw(contentState)));
  };

  return (
    <div className="border p-4 rounded-lg">
      <Toolbar />
      <div className="mt-2">
        <Editor
          editorState={editorState}
          onChange={handleEditorChange}
          plugins={[toolbarPlugin]}
        />
      </div>
      <button onClick={saveContent} className="mt-4 bg-blue-500 text-white p-2 rounded">
        Save Content
      </button>
    </div>
  );
};

export default RichTextEditor;