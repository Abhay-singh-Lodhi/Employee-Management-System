# --- !Ups

create table employees
(
    id           bigint auto_increment not null,
    name         varchar(255),
    email        varchar(255) unique,
    phone        BIGINT(10),
    department   varchar(255),
    role         varchar(255),
    salary       double,
    status       varchar(255),
    joining_date date,
    password     varchar(255),
    constraint pk_employees primary key (id)
);
create index ix_employee_email
    on employees (email);
# --- !Downs

drop table if exists employees;