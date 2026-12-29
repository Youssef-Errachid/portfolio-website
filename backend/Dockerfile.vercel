FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/portfolio-cms-1.0.0.jar app.jar
ENTRYPOINT ["java","-XX:MaxRAMPercentage=70","-jar","app.jar"]
