import { useMutation } from "@tanstack/react-query"
import axios from "axios";
import { sampleStore } from "./utils/sampleStore";
import { toast, Toaster } from "sonner";
import { useEffect } from "react";

function App() {

  const text = sampleStore((state) => state.text);

  useEffect(() => {
    if(text){
      toast(text);
      sampleStore.getState().clearText();
    }
  }, [text]);

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await axios.get('http://localhost:3000/api/hoge');
      return response.data;
    },
  });

  const handlerSample = async () => {
    await mutation.mutate();
  }

  return (
    <div className="w32">
      <h1>デモ</h1>

      {mutation.isIdle && <p>まだリクエストしていません</p>}
      {mutation.isPending && <p>送信中...</p>}
      {mutation.isSuccess && (
        <div>
          <p>✅ 成功！</p>
        </div>
      )}
      {mutation.isError && <p>❌ エラーが発生しました</p>}

      <button onClick={handlerSample} disabled={mutation.isPending}>
        リクエスト実行
      </button>

      <Toaster/>
    </div>
  )
}

export default App
