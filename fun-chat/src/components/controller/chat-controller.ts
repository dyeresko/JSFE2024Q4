import { IUserStatus, User } from '../models/user';
import { Router } from '../router/router';
import { isUserType } from '../utils/utilities';
import { ChatView } from '../view/chat/chat-view';
import { WebsocketController } from './websocket-controller';
import { Request } from '../models/request';

export class ChatController {
  public view: ChatView;
  public user: User | undefined = undefined;
  public currentChatMate: string = '';
  public currentChatMateStatus: string = '';
  private onlineUsers: IUserStatus[] = [];
  private offlineUsers: IUserStatus[] = [];
  private websocketController: WebsocketController;
  private router: Router;

  constructor(websocketController: WebsocketController, router: Router) {
    this.router = router;
    this.websocketController = websocketController;
    websocketController.addHandler((data) => this.handleMessage(data));
    this.view = new ChatView(this, this.router);
    this.getUsers();
  }

  public handleLogOutClick() {
    this.user?.logOut();
    sessionStorage.removeItem('user');
    globalThis.location.hash = '/';
  }

  public handleSearchInput(value: string) {
    const users = [...this.onlineUsers, ...this.offlineUsers];
    this.view.userList.remove();
    this.view.userList = document.createElement('ul');
    this.view.renderUsers(users.filter((user) => user.login.toLowerCase().includes(value.toLocaleLowerCase())));
  }

  public handleListItemClick(listItem: HTMLElement) {
    this.currentChatMate = listItem.textContent ?? '';
    this.currentChatMateStatus = listItem.classList.contains('online-list-item') ? 'online' : 'offline';
    this.view.updateChatMate();
  }

  private addUser(user: IUserStatus) {
    if (user.isLogined) {
      this.offlineUsers = this.offlineUsers.filter((offlineUser) => offlineUser.login !== user.login);
      this.onlineUsers.push(user);
    } else {
      this.onlineUsers = this.onlineUsers.filter((offlineUser) => offlineUser.login !== user.login);
      this.offlineUsers.push(user);
    }
    this.view.userList.remove();
    this.view.userList = document.createElement('ul');
    this.view.renderUsers(this.onlineUsers);
    this.view.renderUsers(this.offlineUsers);
  }

  private getUsers() {
    if (this.websocketController.socket.readyState === WebSocket.OPEN) {
      const userJson = sessionStorage.getItem('user');
      if (userJson !== 'undefined' && userJson) {
        const userData = JSON.parse(userJson);
        if (userData && isUserType(userData)) {
          this.user = new User(userData.name, userData.password, this.websocketController);
          this.user.getActiveUsers();
          this.user.getInactiveUsers();
          this.view.updateUserHeaderText();
        }
      }
    } else {
      setTimeout(() => this.getUsers(), 1000);
    }
  }

  private handleMessage(data: Request): void {
    switch (data.type) {
      case 'USER_EXTERNAL_LOGIN': {
        this.addUser(data.payload.user);
        if (data.payload.user.login === this.currentChatMate) {
          this.currentChatMateStatus = 'online';
        }
        this.view.updateChatMate();
        break;
      }
      case 'USER_EXTERNAL_LOGOUT': {
        this.addUser(data.payload.user);
        if (data.payload.user.login === this.currentChatMate) {
          this.currentChatMateStatus = 'offline';
        }
        this.view.updateChatMate();
        break;
      }
      case 'USER_ACTIVE': {
        if (data.payload?.users) {
          this.onlineUsers = data.payload?.users.filter((onlineUser) => {
            if (this.user?.name) {
              return onlineUser.login !== this.user.name;
            }
          });
        }
        this.view.userList.remove();
        this.view.userList = document.createElement('ul');
        this.view.renderUsers(this.onlineUsers);
        this.view.renderUsers(this.offlineUsers);
        break;
      }
      case 'USER_INACTIVE': {
        if (data.payload?.users) {
          this.offlineUsers = data.payload?.users.filter((offlineUser) => {
            if (this.user?.name) {
              return offlineUser.login !== this.user.name;
            }
          });
        }
        this.view.userList.remove();
        this.view.userList = document.createElement('ul');
        this.view.renderUsers(this.onlineUsers);
        this.view.renderUsers(this.offlineUsers);
        break;
      }
      // No default
    }
  }
}
