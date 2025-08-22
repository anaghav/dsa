class Node {
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {

    constructor(){
        this.head = null;
    }

    prepend(data){
        let newNode = new Node(data);
        if(!this.head){
            this.head = newNode;
            newNode.next = newNode;
            return;
        }
        let temp;
        temp = this.head.next;
        this.head.next = newNode;
        newNode.next = temp;

        temp = this.head.data;
        this.head.data = this.head.next.data;
        this.head.next.data = temp;
        return;
    }

    append(data){
        let newNode = new Node(data);
        if(!this.head){
            this.head = newNode;
            newNode.next = newNode;
            return;
        }
        let temp;
        temp = this.head.next;
        this.head.next = newNode;
        newNode.next = temp;

        temp = this.head.data;
        this.head.data = this.head.next.data;
        this.head.next.data = temp;
        this.head = this.head.next;
        return;
    }


    print(){
        let curr = this.head;
        let str='';
        do{
            str = str + '->' + curr.data;
            curr = curr.next;
        }
        while(curr !== this.head);
        console.log(str);
    }
}

let list1 = new CircularLinkedList();
list1.prepend(1);
list1.prepend(2);
list1.prepend(3);
list1.append(4);
list1.print();