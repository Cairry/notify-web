import { AxiosResponse } from 'axios'
import request from '@/lib/http'
import { Hello } from '@/types/hello'

// export const HelloApi = (params:Hello): Promise<AxiosResponse<Comment>> =>
//     request.get(`/api/w8t/ruleTmpl/ruleTmplList`)

export async function HelloApi(params:Hello) {
    return request.get(`/api/w8t/ruleTmpl/ruleTmplList`);
}
