class Node {
    data: number;
    next: Node | null;

    constructor(data: number){
        this.data = data;
        this.next = null;
    }
}

class LinkedList {

    head: Node | null;

    constructor(){
        this.head = null;
    }

    prepend(data: number){
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }

    append(data: number){
        let newNode = new Node(data);
        let curr = this.head;
        if(curr === null){
            this.head = newNode;
            return;
        }
        while(curr.next !== null){
            curr = curr.next;
        }
        curr.next = newNode;
    }

    deleteFirst(){
        if(this.head){
            this.head = this.head.next;
        }
        return;
    }

    deleteLast(){
        let curr = this.head;
        if(!curr){
            return;
        }
        if(!curr.next){
            this.head=null;
            return;
        }
        while(curr.next?.next){
            curr = curr.next;
        }
        curr.next=null;
    }

    addAtIndex(index: number, data: number){
        let length = this.size();
        if(index < 0 || index > length-1){
            alert('Invalid Index!');
            return;
        }
        if(index === 0){
            this.prepend(data);
            return
        }
        let curr = this.head;
        let newNode = new Node(data);
        for(let i=0; i<index-1; i++){
            curr = curr?.next || null;
        }
        newNode.next = curr?.next || null;
        curr.next = newNode;
        return;
    }

    deleteData(data: number){
        let curr = this.head;
        if(!curr){
            return;
        }
        if(curr.data === data){
            this.head = curr.next;
            return;
        }
        while(curr.next && curr.next.data != data){
            curr = curr.next;
        }  
        if(!curr.next){
            console.log('No such data found');
            return;
        }
        curr.next = curr.next.next;
    }

    reverse(){
        let curr = this.head;
        if(!curr || !curr.next){
            return;
        }
        let nextNode = curr.next;
        curr.next = null;
        let temp;
        while(curr && nextNode){
            temp = nextNode.next;
            nextNode.next = curr;
            curr = nextNode;
            nextNode=temp;
        }
        this.head = curr;
    }

    size(){
        let curr = this.head;
        let count = 0;
        while(curr){
            count++;
            curr=curr.next;
        }
        return count;
    }

    printAllNodes(){
        let curr = this.head;
        let str=''
        while(curr){
            str = str + '->' + curr.data;
            curr = curr.next;
        }
        str = str + '->' + 'null';
        console.log(str);
    }

}

// let list1 = new LinkedList();
// list1.append(2)
// list1.prepend(3);
// list1.prepend(5);
// list1.append(8);
// list1.append(7);
// list1.addAtIndex(0,9);
// list1.addAtIndex(1,10);
// list1.addAtIndex(4,11);
// list1.printAllNodes();
// list1.reverse();
// list1.printAllNodes();


let list2 = new LinkedList();
list2.append(10);
list2.append(20);
list2.append(30);
list2.append(40);
list2.append(50);
list2.printAllNodes();





