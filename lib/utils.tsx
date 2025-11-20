import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ToastAction } from "@/components/ui/toast"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 统一处理 API 请求的 catch 错误。
 * 该函数是通用的，不依赖任何 React Hooks。
 *
 * @param {any} error 捕获到的错误对象。
 * @param {Function} toast 用于显示 toast 的函数。
 * @param {string} [prefixMessage="错误"] 可选，在错误信息前显示的前缀消息。
 */
export const HandleApiError = (
  error: any, 
  toast: (options: any) => void,
  prefixMessage: string = "错误"
) => {
  let errorMessage: string = "未知错误";

  // 检查是否为 Axios 响应错误
  if (error && error.response && error.response.data) {
    if (error.response.data.msg === "failed") {
      // 优先从 'data' 中提取详细错误信息
      errorMessage = error.response.data.data || error.response.data.msg;

      // 使用传递进来的 toast 函数显示消息
      toast({
        title: `${prefixMessage}：${errorMessage}`,
        variant: "destructive", // 使用红色主题表示错误
      });
      return;
    }
  }

  // 对于其他类型的错误，提供一个通用的提示
  toast({
    title: `${prefixMessage}：${error.message || errorMessage}`,
    variant: "destructive",
  });
};