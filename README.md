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
^^ I wrote couple of time variable with two words with lowercase, but the variable is with capital (FOR EX: orderTotal)
and JavaScript could not fine it for reference.
Fix: I changed lowercases with capital. 
