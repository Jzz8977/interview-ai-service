---
id: "fe-1408"
title: "placeholder如何在兼容IE？"
issue_number: 1408
issue_url: "https://github.com/haizlin/fe-interview/issues/1408"
labels: ["html"]
created_at: "2019-10-19T20:36:20Z"
direction: "frontend"
category: "html"
---

# placeholder如何在兼容IE？

## 题目原文（来自 Issue #1408）

第187天 placeholder如何在兼容IE？

## 社区答案（1 条评论）

### 答案 1（@sunshinekl，0 👍）

$(function(){
    // 兼容IE9下的placeholder
    function placeholderSupport() {
        return 'placeholder' in document.createElement('input');
    }
    if(!placeholderSupport()){   // 判断浏览器是否支持 placeholder
        $("[placeholder]").each(function(){
            var _this = $(this);
            var left = _this.css("padding-left");
            _this.parent().append('<span class="placeholder" data-type="placeholder" style="left: ' + left + '">' + _this.attr("placeholder") + '</span>');
            if(_this.val() != ""){
                _this.parent().find("span.placeholder").hide();
            }
            else{
                _this.parent().find("span.placeholder").show();
            }
        }).on("focus", function(){
            $(this).parent().find("span.placeholder").hide();
        }).on("blur", function(){
            var _this = $(this);
            if(_this.val() != ""){
                _this.parent().find("span.placeholder").hide();
            }
            else{
                _this.parent().find("span.placeholder").show();
            }
        });
        // 点击表示placeholder的标签相当于触发input
        $("span.placeholder").on("click", function(){
            $(this).hide();
            $(this).siblings("[placeholder]").trigger("click");
            $(this).siblings("[placeholder]").trigger("focus");
        });
    }
})

---
