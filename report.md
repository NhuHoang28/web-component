Trong phần web-component với vue, có đề xuất thư viện petite-vue 
- là một phiên bản rút gọn tối đa của Vue (khoảng 6kb), được chính tác giả của Vue tạo ra => cú pháp viết code tương tự Vue (như v-if, v-for, v-model).
- Nhúng script của petite-vue từ CDN qua thẻ `<script>` mà không cần dùng build.

=> Thư viện petite-vue chỉ dùng để hiểu cú pháp của Vue, vậy thì có thể tạo file thuần js

### Demo:

Em đã demo được cả 2 cách, mn có thể chạy thử 2 file `.html` để xem demo
1. thuần js (Vanilla-JS.html + Vanilla-JS.js)
2. petite-vue (petite-vue.html ) 

cấu trúc sẽ là:
```html
    <div id="search-app"></div>
    <script src="./search.js"></script>
```
### Kết luận:
- Mặc dù viết theo cú pháp của vue sẽ dễ dàng hơn nhưng với mong muốn ai cũng có thể sửa file js, thì nên dùng cách 1