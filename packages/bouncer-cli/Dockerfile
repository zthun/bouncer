FROM node:lts
ARG VERSION
RUN npm install -g @zthun/bouncer-cli@${VERSION-latest}
EXPOSE 80
EXPOSE 443
CMD ["bouncer-cli"]
