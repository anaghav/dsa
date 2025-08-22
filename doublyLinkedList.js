class Node {
    constructor(data){
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}


class DoublyLinkedList {

    constructor(){
        this.head = null;
    }

    prepend(data){
        let newNode = new Node(data);
        newNode.next = this.head;
        if(this.head){
            this.head.prev = newNode;
        }
        return;
    }

    append(data){
        let newNode = new Node(data);
        if(!this.head){
            this.head = newNode;
            return;
        }
        let curr = this.head;
        while(curr.next){
            curr = curr.next;
        }
        curr.next = newNode;
        newNode.prev = curr;
        return;
    }

    reverse(){
        let curr = this.head;
        if(!curr || !curr.next){
            return;
        }
        let nextNode = curr.next;
        curr.next = null;
        curr.prev = nextNode;
        let temp;
        while(curr && nextNode){
            temp = nextNode.next;
            nextNode.next = curr;
            nextNode.prev = temp;
            curr = nextNode;
            nextNode = temp;
        }
        this.head = curr;
        return;
    }

    print(){
        let curr = this.head;
        let str = '';
        while(curr){
            str = str + '->' + curr.data;
            curr = curr.next;
        }
        str = str + '->' + 'null';
        console.log(str);

        // print reverse
        str = '';
        curr = this.head;
        while(curr.next){
            curr = curr.next;
        }
        while(curr){
            str = str + '->' + curr.data;
            curr = curr.prev;
        }
        str = str + '->' + 'null';
        console.log(str);


    }

}

let list1 = new DoublyLinkedList();
list1.append(1);
list1.append(2);
list1.append(3);
list1.append(4);
list1.print();


list1.reverse();
list1.print();