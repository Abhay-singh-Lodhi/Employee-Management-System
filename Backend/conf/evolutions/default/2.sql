# --- !Ups

create table leave_requests
(
    id          bigint auto_increment not null,
    employee_id bigint                not null,
    start_date  date,
    end_date    date,
    reason      varchar(255),
    status      varchar(255),
    applied_on  date,
    constraint pk_leave_requests primary key (id),
    constraint fk_leave_requests_employee
        foreign key (employee_id)
            references employees (id)
            on delete restrict
            on update restrict
);

create index ix_leave_requests_employee
    on leave_requests (employee_id);


# --- !Downs

drop table if exists leave_requests;