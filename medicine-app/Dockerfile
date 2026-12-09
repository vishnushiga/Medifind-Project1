
# Stage 1: Build Spring Boot application
FROM eclipse-temurin:25-jdk AS build

WORKDIR /app

# Copy Maven wrapper and project configuration
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./

# Make Maven wrapper executable
RUN chmod +x mvnw

# Download dependencies
RUN ./mvnw -B dependency:go-offline

# Copy application source code
COPY src/ src/

# Build executable JAR
RUN ./mvnw -B clean package -DskipTests


# Stage 2: Run Spring Boot application
FROM eclipse-temurin:25-jre

WORKDIR /app

# Install trusted root certificates
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Copy executable JAR from build stage
COPY --from=build /app/target/*.jar app.jar

# Application port
EXPOSE 8080

# Start Spring Boot
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
