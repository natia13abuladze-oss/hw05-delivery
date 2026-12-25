# hw05-delivery


1. When order > 100 & Premium Subscriber = False.
```
Order: 102 Gel
Distance: 15 Km
Premium Subscriber: No
Delivery Fee: 0
Final price including Delivery: 102
```
2. When order < 100 & Premium Subscriber = False.

```
Order: 99 Gel
Distance: 15 Km
Premium Subscriber: No
Delivery Fee: 12.5
Final price including Delivery: 111.5
```
3. When Premium Subscriber = true

```
Order: 200 Gel
Distance: 15 Km
Premium Subscriber: Yes
Delivery Fee: 0
Final price including Delivery: 200
```
- Most common mistake 
```c:\Users\nabul230\Documents\hw01-hello\delivery.js:33
console.log(`Final price including Delivery: ${ordertotal + finalFee}`)
                                               ^
ReferenceError: ordertotal is not defined
``` 
``Cause:`` I wrote some two-word variable names in lowercase (for example ordertotal),
but the variable is declared with a capital letter (orderTotal).
JavaScript is case-sensitive, so it could not find the variable.
``Fix:`` I changed the lowercase letters to capital letters so the names match.
