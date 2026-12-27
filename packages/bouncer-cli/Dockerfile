FROM node:lts
ARG VERSION=latest
RUN npm install -g @zthun/bouncer-cli@${VERSION}
EXPOSE 80
EXPOSE 443
CMD ["bouncer-cli"]
