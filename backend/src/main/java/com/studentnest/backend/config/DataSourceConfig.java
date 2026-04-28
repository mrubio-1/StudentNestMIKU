package com.studentnest.backend.config;

import com.zaxxer.hikari.HikariDataSource;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.springframework.boot.hibernate.autoconfigure.HibernatePropertiesCustomizer;
import org.springframework.core.env.Environment;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSourceConfig
{
    private static final int DEFAULT_POSTGRES_PORT = 5432;
    private static final String HIBERNATE_DIALECT = "hibernate.dialect";
    private static final String POSTGRES_DIALECT = "org.hibernate.dialect.PostgreSQLDialect";

    @Bean
    public HikariDataSource dataSource(Environment environment)
    {
        String renderDatabaseUrl = databaseUrl(environment);

        if (isPostgresUrl(renderDatabaseUrl))
        {
            return renderPostgresDataSource(renderDatabaseUrl);
        }

        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(environment.getProperty(
                "spring.datasource.url",
                "jdbc:h2:file:./data/studentnest;AUTO_SERVER=TRUE"
        ));
        dataSource.setUsername(environment.getProperty("spring.datasource.username", "sa"));
        dataSource.setPassword(environment.getProperty("spring.datasource.password", ""));
        dataSource.setDriverClassName(environment.getProperty(
                "spring.datasource.driver-class-name",
                "org.h2.Driver"
        ));

        return dataSource;
    }

    @Bean
    public HibernatePropertiesCustomizer hibernatePropertiesCustomizer(Environment environment)
    {
        return (Map<String, Object> properties) -> {
            if (isPostgresUrl(databaseUrl(environment)))
            {
                properties.put(HIBERNATE_DIALECT, POSTGRES_DIALECT);
            }
        };
    }

    private HikariDataSource renderPostgresDataSource(String databaseUrl)
    {
        URI databaseUri = URI.create(databaseUrl);
        String userInfoValue = databaseUri.getUserInfo();

        if (userInfoValue == null || userInfoValue.isBlank())
        {
            throw new IllegalArgumentException("DATABASE_URL must include a username and password.");
        }

        String[] userInfo = userInfoValue.split(":", 2);
        int port = databaseUri.getPort() == -1 ? DEFAULT_POSTGRES_PORT : databaseUri.getPort();
        String jdbcUrl = "jdbc:postgresql://"
                + databaseUri.getHost()
                + ":"
                + port
                + databaseUri.getPath()
                + queryString(databaseUri);

        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(jdbcUrl);
        dataSource.setUsername(decode(userInfo[0]));
        dataSource.setPassword(userInfo.length > 1 ? decode(userInfo[1]) : "");
        dataSource.setDriverClassName("org.postgresql.Driver");
        dataSource.setPoolName("StudentNestPostgresPool");

        return dataSource;
    }

    private String databaseUrl(Environment environment)
    {
        return environment.getProperty("DATABASE_URL", "").trim();
    }

    private boolean isPostgresUrl(String databaseUrl)
    {
        return databaseUrl.startsWith("postgresql://") || databaseUrl.startsWith("postgres://");
    }

    private String queryString(URI databaseUri)
    {
        return databaseUri.getRawQuery() == null ? "" : "?" + databaseUri.getRawQuery();
    }

    private String decode(String value)
    {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }
}
